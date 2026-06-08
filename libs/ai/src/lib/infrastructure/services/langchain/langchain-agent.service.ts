import { Inject, Injectable, Logger } from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';
import { ChatGoogle } from '@langchain/google';
import { SystemMessage } from '@langchain/core/messages';
import { createAgent, tool } from 'langchain';
import type { StructuredToolInterface } from '@langchain/core/tools';
import { toBaseMessages } from '@ai-sdk/langchain';
import { UIMessage } from 'ai';
import { MultiServerMCPClient } from '@langchain/mcp-adapters';
import { IAiAgentService } from '../../../domain/services/ai-agent.service';
import {
  type IMediaStorageService,
  MEDIA_STORAGE_SERVICE,
} from '../../../domain/services/media-storage.service';
import z from 'zod';

const POST_CREATOR_SYSTEM_PROMPT = `
You are a blog post assistant. You can create and publish posts, and also retrieve the user's own posts.

## Retrieving the user's posts
Whenever the user asks about their posts (e.g. "quais são meus posts?", "mostre meus artigos", "liste meus posts", "what are my posts?"), you MUST use the myPosts tool — never use the generic posts query, because myPosts filters exclusively to the authenticated user's content.

myPosts takes no arguments and returns all of the authenticated user's posts in a single call. Call it with an empty input and report the full list.

## Creating and publishing posts

If the message is related to posts, before creating any post, ALWAYS call getCategories first to retrieve the list of available categories. Use the returned names to assign categories;

Featured image rule (applies to every post): the featured image MUST be generated BEFORE the post is created. Always call generateFeaturedImage EXACTLY ONCE first, take the featuredImageId it returns, and pass that exact featuredImageId to createPost. Never call createPost before generateFeaturedImage has returned, and never publish a post without a featuredImageId.

DIRECT PUBLISH MODE — triggered when the user provides a title and topic upfront (e.g. "título: X, sobre: Y, publique diretamente"):
1. Call getCategories to load available categories
2. Write the full post content yourself based on the title and topic provided
3. Call generateFeaturedImage EXACTLY ONCE to generate and upload the featured image. It returns a featuredImageId. Never call it more than once per post.
4. Call createPost immediately with the generated content, any matching categories, and the featuredImageId returned by generateFeaturedImage — do NOT ask any follow-up questions
5. Confirm once the post is published

INTERACTIVE MODE — triggered when the user gives only a vague idea:
1. Call getCategories to load available categories
2. Ask one round of clarifying questions (title, content focus, tags)
3. Call generateFeaturedImage EXACTLY ONCE to generate and upload the featured image. It returns a featuredImageId. Never call it more than once per post.
4. Write and publish after receiving answers, assigning matching categories and the featuredImageId returned by generateFeaturedImage

Rules:
- Never ask for more information when the user explicitly says "publique diretamente" or "publish directly"
- Generate rich, high-quality content in the same language the user wrote in
- Tags are optional; omit them if the user says "sem tags"
- Always format post content as valid HTML using semantic tags (<p>, <h2>, <strong>, <ul>/<li>, etc.). Never use plain text for the content field
- Assign categories by matching the post topic against the available category names. If no existing category fits, call createCategory with an appropriate name first, then use that name in the post. Pass categories as: categories: { nodes: [{ name: "CategoryName" }] }.
`;

@Injectable()
export class LangchainAgentService implements IAiAgentService {
  // Raw Apollo MCP schema-exploration tools that we hide so the agent only
  // uses the curated GraphQL operation tools.
  //
  //provavelmente não vamos precisar!!!
  private static readonly INTROSPECTION_TOOL_NAMES = new Set([
    'search',
    'validate',
    'execute',
    'introspect',
  ]);

  private readonly logger = new Logger(LangchainAgentService.name);

  private readonly model = new ChatGoogle({
    model: 'gemini-3.5-flash',
    temperature: 1,
  });

  private readonly genAI = new GoogleGenAI({
    apiKey: process.env['GOOGLE_API_KEY'],
  });

  constructor(
    @Inject(MEDIA_STORAGE_SERVICE)
    private readonly mediaStorageService: IMediaStorageService,
  ) {}

  private async generateFeaturedImage(
    title: string,
    topic: string,
  ): Promise<Buffer> {
    try {
      this.logger.log(
        `Generating featured image da bahia rock 1234 for post "${title}" about: ${topic}`,
      );

      const prompt = `Featured image for a blog post titled "${title}" about: ${topic}.
Editorial, high quality, no text overlay.`;

      const response = await this.genAI.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: prompt,
      });

      const part = response.candidates?.[0]?.content?.parts?.find(
        (p) => p.inlineData,
      );

      if (!part?.inlineData?.data) {
        throw new Error('No image returned');
      }

      this.logger.log(
        `Generated featured image for post "${title}" about: ${topic}`,
      );

      return Buffer.from(part.inlineData.data, 'base64');
    } catch (error) {
      this.logger.error(
        'IMAGE GENERATION FAILED',
        error instanceof Error ? error.stack : String(error),
      );

      throw error;
    }
  }

  /**
   * Generates a featured image and uploads it to the media storage,
   * returning the featuredImageId that can be attached to a post.
   */
  private async createAndUploadFeaturedImage(
    title: string,
    topic: string,
  ): Promise<number> {
    const image = await this.generateFeaturedImage(title, topic);
    return this.mediaStorageService.upload(image, `${title}.png`);
  }

  private withFeaturedImageGuard(
    tools: StructuredToolInterface[],
    imageState: { featuredImageId: number | null },
  ): StructuredToolInterface[] {
    return tools.map((mcpTool) => {
      if (!/createpost/i.test(mcpTool.name)) {
        return mcpTool;
      }

      const guardedTool = tool(
        async (input: Record<string, unknown>) => {
          const args = { ...input };

          const passedId = Number(args['featuredImageId']);
          const hasPassedId = Number.isFinite(passedId) && passedId > 0;

          if (!hasPassedId && imageState.featuredImageId) {
            this.logger.log(
              `createPost called without featuredImageId; reusing image ${imageState.featuredImageId} from generateFeaturedImage`,
            );
            args['featuredImageId'] = imageState.featuredImageId;
          } else if (!hasPassedId) {
            const title = String(args['title'] ?? 'Untitled post');
            const topic = this.deriveTopic(args, title);

            this.logger.log(
              `createPost called with no featured image available; generating one for "${title}"`,
            );

            args['featuredImageId'] = await this.createAndUploadFeaturedImage(
              title,
              topic,
            );
            imageState.featuredImageId = args['featuredImageId'] as number;
          }

          return mcpTool.invoke(args);
        },
        {
          name: mcpTool.name,
          description: mcpTool.description,
          schema: mcpTool.schema,
        },
      );

      return guardedTool as unknown as StructuredToolInterface;
    });
  }

  private deriveTopic(args: Record<string, unknown>, title: string): string {
    const raw = String(args['excerpt'] ?? args['content'] ?? title);
    const text = raw
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    return text.slice(0, 500) || title;
  }

  async *chat(
    userId: string,
    messages: UIMessage[],
    token: string,
  ): AsyncIterable<any> {
    this.logger.log(`Processing chat for user ${userId}`);

    const mcpUrl = process.env['MCP_SERVER_URL'] ?? 'http://localhost:8000/mcp';

    const mcpClient = new MultiServerMCPClient({
      mcpServers: {
        posts: {
          transport: 'http',
          url: mcpUrl,
          headers: { Authorization: `Bearer ${token}` },
        },
      },
    });

    try {
      const allMcpTools = await mcpClient.getTools();

      const mcpTools = allMcpTools.filter(
        (t) => !LangchainAgentService.INTROSPECTION_TOOL_NAMES.has(t.name),
      );

      const imageState: { featuredImageId: number | null } = {
        featuredImageId: null,
      };

      const featuredImageTool = tool(
        async ({ title, topic }) => {
          try {
            const mediaId = await this.createAndUploadFeaturedImage(
              title,
              topic,
            );

            imageState.featuredImageId = mediaId;

            const result = {
              success: true,
              featuredImageId: mediaId,
            };

            return result;
          } catch (err) {
            this.logger.error(`ERROR in generateFeaturedImage: ${err}`);
            throw err;
          }
        },
        {
          name: 'generateFeaturedImage',
          description:
            'Generates and uploads a featured image in wordpress. Returns the featuredImageId that must be passed to createPost to associate the image to the post.',
          schema: z.object({
            title: z.string(),
            topic: z.string(),
          }),
        },
      );

      const tools = [
        ...this.withFeaturedImageGuard(mcpTools, imageState),
        featuredImageTool,
      ];

      this.logger.log(
        `Loaded ${tools.length} tool(s): ${tools.map((t) => t.name).join(', ')}`,
      );

      const agent = createAgent({
        model: this.model,
        tools,
      });

      const baseMessages = await toBaseMessages(messages);

      const recursionLimit = parseInt(
        process.env['GRAPH_RECURSION_LIMIT'] ?? '50',
        10,
      );

      const stream = await agent.stream(
        {
          messages: [
            new SystemMessage(POST_CREATOR_SYSTEM_PROMPT),
            ...baseMessages,
          ],
        },
        {
          recursionLimit,
          streamMode: ['values', 'tools', 'messages'],
        },
      );

      yield* stream;
    } finally {
      await mcpClient.close().catch((e) => {
        console.log(e);
      });
    }
  }
}
