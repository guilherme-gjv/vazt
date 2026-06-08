/**
 * Error thrown by the GraphQL `execute` helper. Mirrors the public surface of
 * `@orpc/client`'s `ORPCError` (`status` / `code` / `data`) so a single
 * resolver (`resolveErrorStatus`) handles errors from both backends without
 * special-casing.
 */
export class GraphQLApiError extends Error {
  readonly status?: number;
  readonly code?: string;
  readonly data?: unknown;

  constructor(
    message: string,
    options: {
      status?: number;
      code?: string;
      data?: unknown;
      cause?: unknown;
    } = {},
  ) {
    super(message, { cause: options.cause });
    this.name = 'GraphQLApiError';
    this.status = options.status;
    this.code = options.code;
    this.data = options.data;
  }
}
