import { parse, print, visit, type NameNode } from 'graphql';

/**
 * Per-subgraph map of root operation type renames.
 *
 * WPGraphQL names its root operation types `RootQuery` / `RootMutation`
 * (instead of the spec-default `Query` / `Mutation`). Apollo Federation
 * normalizes these to `Query` / `Mutation` when composing the supergraph,
 * but the WordPress subgraph still *executes* against `RootQuery`.
 *
 * As a result, any type condition the query planner dispatches to that
 * subgraph as `... on Query` (which is what a client fragment written
 * `on Query` becomes) references a type the WordPress schema doesn't have,
 * so the selection resolves to nothing and `data` comes back empty.
 *
 * Rewriting the type conditions on the wire — and only for the affected
 * subgraph — keeps clients writing `on Query` while WordPress sees the name
 * it actually understands.
 */
export const SUBGRAPH_ROOT_TYPE_RENAMES: Record<
  string,
  Record<string, string>
> = {
  posts: {
    Query: 'RootQuery',
    Mutation: 'RootMutation',
    Subscription: 'RootSubscription',
  },
};

// parsed-string cache keyed by `${query}` is unnecessary because the planner
// produces highly variable operations; instead we cache the rewritten result
// keyed by the original query string to avoid reparsing identical fetches.
const cache = new Map<string, string>();
const CACHE_LIMIT = 500;

const renameNameNode = (node: NameNode, value: string): NameNode => ({
  ...node,
  value,
});

/**
 * Rewrites the root operation type conditions of an outgoing subgraph
 * operation according to `renames` (e.g. `Query` -> `RootQuery`).
 *
 * Only inline-fragment and named-fragment type conditions are touched —
 * those are the only places a root object type name can appear in an
 * operation document. Input/variable types never reference the root object
 * type, so this is safe to apply blanket for the target subgraph.
 *
 * Returns the original string unchanged if it can't be parsed (e.g. an APQ
 * hash-only request with no body).
 */
export function rewriteRootTypeConditions(
  query: string,
  renames: Record<string, string>,
): string {
  const cacheKey = `${Object.keys(renames).join(',')}::${query}`;
  const cached = cache.get(cacheKey);
  if (cached !== undefined) return cached;

  let result = query;
  try {
    const doc = parse(query);

    const rewriteTypeCondition = (node: {
      typeCondition?: { name: NameNode } | null;
    }) => {
      const current = node.typeCondition?.name.value;
      if (!current || !renames[current]) return undefined;
      return {
        ...node,
        typeCondition: {
          ...node.typeCondition,
          name: renameNameNode(node.typeCondition!.name, renames[current]),
        },
      };
    };

    const edited = visit(doc, {
      InlineFragment: rewriteTypeCondition,
      FragmentDefinition: rewriteTypeCondition,
    });

    result = print(edited);
  } catch {
    result = query;
  }

  if (cache.size >= CACHE_LIMIT) cache.clear();
  cache.set(cacheKey, result);
  return result;
}

/**
 * Builds the inverse of a forward rename map: `{ Query: 'RootQuery' }` becomes
 * `{ RootQuery: 'Query' }`. Used to translate the subgraph's real `__typename`
 * values back to the names the supergraph (and thus the client) expects.
 */
export function invertRenames(
  renames: Record<string, string>,
): Record<string, string> {
  const inverse: Record<string, string> = {};
  for (const [from, to] of Object.entries(renames)) inverse[to] = from;
  return inverse;
}

/**
 * Walks a subgraph response and rewrites every `__typename` whose value is one
 * of the subgraph's real root-type names (e.g. `RootQuery`) back to the name
 * the supergraph uses (`Query`).
 *
 * This is the response-side half of the federation root-type conversion. Apollo
 * matches the runtime `__typename` against client fragment type conditions
 * (`... on Query`); if the WordPress subgraph reports `RootQuery` the condition
 * fails and the gateway silently drops the whole selection (returning `{}`).
 *
 * Only exact-string matches are rewritten, so real types whose names merely
 * start with `RootQuery` (e.g. `RootQueryToPostConnection`) are left untouched.
 * The response object is mutated in place and also returned for convenience.
 */
export function normalizeRootTypenames<T>(
  data: T,
  inverseRenames: Record<string, string>,
): T {
  if (Array.isArray(data)) {
    for (const item of data) normalizeRootTypenames(item, inverseRenames);
    return data;
  }

  if (data && typeof data === 'object') {
    const obj = data as Record<string, unknown>;
    const typename = obj['__typename'];
    if (typeof typename === 'string' && inverseRenames[typename]) {
      obj['__typename'] = inverseRenames[typename];
    }
    for (const key of Object.keys(obj)) {
      const value = obj[key];
      if (value && typeof value === 'object') {
        normalizeRootTypenames(value, inverseRenames);
      }
    }
  }

  return data;
}
