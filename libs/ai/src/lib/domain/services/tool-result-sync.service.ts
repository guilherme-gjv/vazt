export const TOOL_RESULT_SYNC_SERVICE_TOKEN = Symbol(
  'TOOL_RESULT_SYNC_SERVICE_TOKEN',
);

export type ToolExecutionData = { postIds: string[]; categoryIds: string[] };

export interface IToolResultSyncService {
  createAccumulator(): ToolExecutionData;
  tapStream<T>(
    stream: AsyncIterable<T>,
    data: ToolExecutionData,
  ): AsyncIterable<T>;
}
