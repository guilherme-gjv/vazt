import { Injectable } from '@nestjs/common';
import {
  IToolResultSyncService,
  ToolExecutionData,
} from '../../domain/services/tool-result-sync.service';

@Injectable()
export class ToolResultSyncService implements IToolResultSyncService {
  createAccumulator(): ToolExecutionData {
    return { postIds: [], categoryIds: [] };
  }

  tapStream<T>(
    stream: AsyncIterable<T>,
    data: ToolExecutionData,
  ): AsyncIterable<T> {
    return this.tap(stream, data);
  }

  private async *tap<T>(
    stream: AsyncIterable<T>,
    data: ToolExecutionData,
  ): AsyncIterable<T> {
    const seen = new Set<string>();

    for await (const chunk of stream) {
      const candidates: unknown[] = [];

      const isArrayWithTwoElements = Array.isArray(chunk) && chunk.length === 2;
      const isFirstElementString =
        isArrayWithTwoElements && typeof (chunk as unknown[])[0] === 'string';

      if (isArrayWithTwoElements && isFirstElementString) {
        const [mode, payload] = chunk as [string, unknown];

        if (mode === 'values' && payload && typeof payload === 'object') {
          const state = payload as Record<string, unknown>;
          if (Array.isArray(state['messages'])) {
            candidates.push(...(state['messages'] as unknown[]));
          }
        } else if (mode === 'messages' && Array.isArray(payload)) {
          const messageTuple = payload as [unknown];
          candidates.push(messageTuple[0]);
        }
      } else if (chunk && typeof chunk === 'object' && !Array.isArray(chunk)) {
        const obj = chunk as Record<string, unknown>;
        if (Array.isArray(obj['messages'])) {
          candidates.push(...(obj['messages'] as unknown[]));
        }
      }

      for (const msg of candidates) {
        if (!msg || typeof msg !== 'object') {
          continue;
        }

        const m = msg as Record<string, unknown>;
        const hasToolCallId = 'tool_call_id' in m;
        const hasContent = 'content' in m;

        if (!hasToolCallId || !hasContent) {
          continue;
        }

        const toolCallId = String(m['tool_call_id']);
        if (seen.has(toolCallId)) {
          continue;
        }

        seen.add(toolCallId);

        const raw = m['content'];
        let content = '';
        if (typeof raw === 'string') {
          content = raw;
        } else {
          content = JSON.stringify(raw);
        }

        try {
          const parsed = JSON.parse(content);

          const postId = parsed?.data?.createPost?.post?.id;
          if (postId) {
            data.postIds.push(String(postId));
          }

          const categoryId = parsed?.data?.createCategory?.category?.id;
          if (categoryId) {
            data.categoryIds.push(String(categoryId));
          }
        } catch {
          // Ignore JSON parsing errors. Some tools (or errors like ApiError) 
          // return plain text, which is fine to ignore here since we only 
          // care about extracting post/category IDs from valid JSON responses.
        }
      }

      yield chunk;
    }
  }
}
