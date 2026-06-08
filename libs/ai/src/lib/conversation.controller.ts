import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Query,
  Inject,
  NotFoundException,
  UnauthorizedException,
  Req,
  Res,
} from '@nestjs/common';
import type { Request } from 'express';
import { verifyAccessToken } from 'better-auth/oauth2';
import { AllowAnonymous } from '@thallesp/nestjs-better-auth';
import {
  type IConversationRepository,
  CONVERSATION_REPOSITORY_TOKEN,
} from './domain/repositories/conversation.repository';
import {
  type IAiAgentService,
  AI_AGENT_TOKEN,
} from './domain/services/ai-agent.service';
import { pipeUIMessageStreamToResponse, UIMessage, isTextUIPart } from 'ai';
import { toUIMessageStream } from '@ai-sdk/langchain';
import { v4 as uuidv4 } from 'uuid';
import {
  ConversationEntity,
  type MessageProps,
} from './domain/entities/conversation.entity';
import {
  type IWordpressContentService,
  WORDPRESS_CONTENT_SERVICE_TOKEN,
} from './domain/services/wordpress-content.service';
import {
  type IToolResultSyncService,
  TOOL_RESULT_SYNC_SERVICE_TOKEN,
} from './domain/services/tool-result-sync.service';

function getDescendants(
  msgs: MessageProps[],
  parentId: string | null,
): MessageProps[] {
  const result: MessageProps[] = [];
  const queue = msgs.filter((m) => m.parentId === parentId);
  while (queue.length > 0) {
    const msg = queue.shift()!;
    result.push(msg);
    queue.push(...msgs.filter((m) => m.parentId === msg.id));
  }
  return result;
}

@Controller('chat')
export class ConversationController {
  constructor(
    @Inject(CONVERSATION_REPOSITORY_TOKEN)
    private readonly conversationRepository: IConversationRepository,
    @Inject(AI_AGENT_TOKEN)
    private readonly aiAgentService: IAiAgentService,
    @Inject(TOOL_RESULT_SYNC_SERVICE_TOKEN)
    private readonly toolResultSyncService: IToolResultSyncService,
    @Inject(WORDPRESS_CONTENT_SERVICE_TOKEN)
    private readonly wordpressContentService: IWordpressContentService,
  ) {}

  private async extractAuth(
    req: Request,
  ): Promise<{ userId: string; token: string }> {
    const authHeader =
      (req.headers as Record<string, string>)?.authorization ?? '';

    if (!authHeader.startsWith('Bearer ')) throw new UnauthorizedException();

    const token = authHeader.slice(7);
    try {
      const payload = await verifyAccessToken(token, {
        jwksUrl: `${process.env.BASE_URL}/api/auth/jwks`,
        verifyOptions: {
          issuer: `${process.env.BASE_URL}/api/auth`,
          // Accept any audience that could appear in the token's aud array
          audience: [
            process.env.BASE_URL ?? '',
            process.env.MCP_SERVER_URL ?? '',
          ].filter(Boolean),
        },
      });
      const userId = payload.sub as string | undefined;
      if (!userId) throw new UnauthorizedException();
      return { userId, token };
    } catch {
      throw new UnauthorizedException();
    }
  }

  @Post()
  @AllowAnonymous()
  async sendMessage(
    @Body()
    body: {
      messages: UIMessage[];
      id?: string;
      parentId?: string | null;
      deleteFromParentId?: string | null;
    },
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const { userId, token } = await this.extractAuth(req);

    const conversationId = body.id ?? uuidv4();

    const existing = body.id
      ? await this.conversationRepository.findOne({ id: body.id, userId })
      : null;

    const existingById = new Map<string, MessageProps>(
      (existing?.messages ?? []).map((m) => [m.id, m]),
    );

    const toolData = this.toolResultSyncService.createAccumulator();

    const stream = this.aiAgentService.chat(userId, body.messages ?? [], token);

    const uiStream = toUIMessageStream(
      this.toolResultSyncService.tapStream(stream, toolData),
      {
        onFinal: async (completion) => {
          // Persist only messages not already stored so that the existing
          // tree is preserved and edits append a new branch instead of
          // overwriting history.
          const incomingMessages = body.messages ?? [];
          const newMessages: MessageProps[] = [];

          for (let i = 0; i < incomingMessages.length; i++) {
            const m = incomingMessages[i];
            if (existingById.has(m.id)) continue;
            if (m.role !== 'user' && m.role !== 'assistant') continue;

            // parentId: explicit body.parentId for the first new message,
            // then chain through the new messages; fall back to the
            // preceding message in the incoming array for a fresh conversation.
            let parentId: string | null;
            if (newMessages.length === 0) {
              parentId =
                body.parentId !== undefined
                  ? (body.parentId ?? null)
                  : (incomingMessages[i - 1]?.id ?? null);
            } else {
              parentId = newMessages[newMessages.length - 1].id;
            }

            newMessages.push({
              id: m.id,
              parentId,
              role: m.role as 'user' | 'assistant',
              content: m.parts
                .filter(isTextUIPart)
                .map((p) => p.text)
                .join(''),
              createdAt: new Date(),
            });
          }

          const lastNewMessageId =
            newMessages.length > 0
              ? newMessages[newMessages.length - 1].id
              : (incomingMessages.at(-1)?.id ?? null);

          const assistantMessage: MessageProps = {
            id: uuidv4(),
            parentId: lastNewMessageId,
            role: 'assistant',
            content: completion,
            createdAt: new Date(),
            ...(toolData.postIds[0] && { createdPostId: toolData.postIds[0] }),
            ...(toolData.categoryIds[0] && {
              createdCategoryId: toolData.categoryIds[0],
            }),
          };

          // Delete WordPress content from old branch messages and strip them
          // from the tree before persisting. allSettled ensures a failed
          // remote deletion never aborts saving the conversation.
          if (body.deleteFromParentId !== undefined && existing) {
            const descendants = getDescendants(
              existing.messages,
              body.deleteFromParentId,
            );
            await Promise.allSettled([
              ...descendants
                .filter((m) => m.createdPostId)
                .map((m) =>
                  this.wordpressContentService.deletePost(m.createdPostId!),
                ),
              ...descendants
                .filter((m) => m.createdCategoryId)
                .map((m) =>
                  this.wordpressContentService.deleteCategory(
                    m.createdCategoryId!,
                  ),
                ),
            ]);
            const descendantIds = new Set(descendants.map((d) => d.id));
            existing.messages = existing.messages.filter(
              (m) => !descendantIds.has(m.id),
            );
          }

          const allMessages: MessageProps[] = [
            ...(existing?.messages ?? []),
            ...newMessages,
            assistantMessage,
          ];

          if (existing) {
            await this.conversationRepository.nativeUpdate(
              { id: conversationId },
              { messages: allMessages, updatedAt: new Date() },
            );
          } else {
            const conv = new ConversationEntity({
              id: conversationId,
              userId,
              messages: allMessages,
              createdAt: new Date(),
              updatedAt: new Date(),
            });
            await this.conversationRepository.insert(conv);
          }
        },
      },
    );

    pipeUIMessageStreamToResponse({
      stream: uiStream,
      response: res as any,
      headers: {
        'x-conversation-id': conversationId,
      },
    });
  }

  @Get(':id')
  @AllowAnonymous()
  async getConversation(@Param('id') id: string) {
    const conversation = await this.conversationRepository.findOne({ id });
    if (!conversation) {
      throw new NotFoundException(`Conversation ${id} not found`);
    }
    return conversation.toPlainObject();
  }

  @Get()
  @AllowAnonymous()
  async getConversationsByUser(@Query('userId') userId: string) {
    const conversations =
      await this.conversationRepository.findAllByUserId(userId);
    return conversations.map((c) => c.toPlainObject());
  }
}
