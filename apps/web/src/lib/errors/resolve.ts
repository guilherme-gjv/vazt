import { GRAPHQL_CODE_TO_STATUS } from './codes';

/**
 * Single source of truth for turning an unknown error from any backend
 * (oRPC `ORPCError`, GraphQL `GraphQLApiError`, AxiosError, …) into the HTTP
 * status we route on.
 *
 * We deliberately **duck-type** `.status` / `.code` instead of relying on
 * `instanceof ORPCError`: with Next.js "Optimized SSR" the oRPC client runs in
 * a separate dependency graph, so `instanceof` checks can silently fail across
 * contexts. Reading the public readonly fields is robust everywhere.
 */
function hasOwnNumber(value: unknown, key: string): number | undefined {
  if (value && typeof value === 'object' && key in value) {
    const candidate = (value as Record<string, unknown>)[key];
    if (typeof candidate === 'number' && Number.isFinite(candidate)) {
      return candidate;
    }
  }
  return undefined;
}

function hasOwnString(value: unknown, key: string): string | undefined {
  if (value && typeof value === 'object' && key in value) {
    const candidate = (value as Record<string, unknown>)[key];
    if (typeof candidate === 'string' && candidate.length > 0) {
      return candidate;
    }
  }
  return undefined;
}

function isAxiosLike(value: unknown): value is {
  isAxiosError?: boolean;
  response?: { status?: number; data?: unknown };
} {
  return (
    !!value &&
    typeof value === 'object' &&
    ('isAxiosError' in value || 'response' in value)
  );
}

function statusFromSingle(error: unknown): number | undefined {
  // Direct numeric status (ORPCError, GraphQLApiError, any thrown object).
  const directStatus = hasOwnNumber(error, 'status');
  if (directStatus !== undefined) {
    return directStatus;
  }

  // AxiosError — status lives on `response.status`.
  if (isAxiosLike(error) && typeof error.response?.status === 'number') {
    return error.response.status;
  }

  // Code-only fallback: a status may have been stripped crossing a context
  // boundary, but the string code often survives.
  const code = hasOwnString(error, 'code');
  if (code && code in GRAPHQL_CODE_TO_STATUS) {
    return GRAPHQL_CODE_TO_STATUS[code];
  }

  return undefined;
}

export function resolveErrorStatus(error: unknown): number | undefined {
  const direct = statusFromSingle(error);
  if (direct !== undefined) {
    return direct;
  }

  // Shallow (one level) cause unwrap — TanStack Query / React sometimes wrap
  // the original error.
  if (error && typeof error === 'object' && 'cause' in error) {
    return statusFromSingle((error as { cause: unknown }).cause);
  }

  return undefined;
}

export function resolveErrorCode(error: unknown): string | undefined {
  const direct = hasOwnString(error, 'code');
  if (direct) {
    return direct;
  }

  if (isAxiosLike(error)) {
    const fromBody = hasOwnString(error.response?.data, 'code');
    if (fromBody) {
      return fromBody;
    }
  }

  if (error && typeof error === 'object' && 'cause' in error) {
    return hasOwnString((error as { cause: unknown }).cause, 'code');
  }

  return undefined;
}

/** True for statuses that have a dedicated Next.js page / auth interrupt. */
export function isAuthInterruptStatus(
  status: number | undefined,
): status is 401 | 403 | 404 {
  return status === 401 || status === 403 || status === 404;
}
