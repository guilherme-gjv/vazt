export function detectToolResult(result: unknown): 'success' | 'error' | 'unknown' {
  if (result == null) return 'unknown';
  if (typeof result === 'object') {
    const obj = result as Record<string, unknown>;
    const hasError =
      ('error' in obj && !!obj['error']) ||
      ('errors' in obj &&
        Array.isArray(obj['errors']) &&
        (obj['errors'] as unknown[]).length > 0);
    return hasError ? 'error' : 'success';
  }
  return 'success';
}

/**
 * Extracts the databaseId of a post created via the createPost mutation, so the
 * UI can link to /posts/{databaseId}. Returns null when the result is not a
 * successful post creation.
 */
export function extractCreatedPostId(result: unknown): number | null {
  if (!result || typeof result !== 'object') return null;
  const obj = result as Record<string, unknown>;
  const data = (obj['data'] ?? obj) as Record<string, unknown>;
  const createPost = data?.['createPost'] as
    | { post?: { databaseId?: unknown } }
    | undefined;
  const id = createPost?.post?.databaseId;
  return typeof id === 'number' && Number.isFinite(id) ? id : null;
}

/**
 * Resolves a created post id into the numeric databaseId used by the /posts/{id}
 * route. The backend persists the WPGraphQL Relay global id (base64 of
 * "post:123"), so when the value is a base64-encoded global id it is decoded and
 * the trailing databaseId is returned. Plain numeric ids are passed through
 * unchanged.
 */
export function resolveCreatedPostId(
  id: string | number,
): string | number {
  if (typeof id === 'number') return id;

  // Already a plain numeric id — keep as is.
  if (/^\d+$/.test(id)) return id;

  try {
    const decoded =
      typeof atob === 'function'
        ? atob(id)
        : Buffer.from(id, 'base64').toString('utf-8');
    // WPGraphQL global ids decode to "<type>:<databaseId>", e.g. "post:123".
    const match = /^[^:]+:(\d+)$/.exec(decoded);
    if (match) return match[1];
  } catch {
    // Not valid base64 — fall through and keep the original value.
  }

  return id;
}

type ToolPartLike = {
  type?: string;
  state?: string;
  output?: unknown;
};

/**
 * Returns true when any tool part in a message represents a successful post
 * creation. Used to detect when a finished chat turn published a post so that
 * dependent views (e.g. the feed) can be refreshed. Mirrors the parsing done in
 * ChatInterface's ToolCallPart.
 */
export function partsContainCreatedPost(
  parts: ReadonlyArray<{ type: string }> | undefined,
): boolean {
  if (!parts) return false;
  for (const part of parts) {
    const p = part as ToolPartLike;
    if (p.type !== 'dynamic-tool' || p.state !== 'output-available') continue;
    let result: unknown = p.output;
    if (typeof p.output === 'string') {
      try {
        result = JSON.parse(p.output);
      } catch {
        result = p.output;
      }
    }
    if (
      detectToolResult(result) === 'success' &&
      extractCreatedPostId(result) != null
    ) {
      return true;
    }
  }
  return false;
}

export function creationBadgeLabel(toolName: string): string | null {
  const lower = toolName.toLowerCase();
  if (!lower.includes('create') && !lower.includes('publish')) return null;
  if (lower.includes('post')) return 'Post created';
  if (lower.includes('categor')) return 'Category created';
  if (lower.includes('page')) return 'Page created';
  return 'Created';
}
