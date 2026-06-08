'use client';

import { PostFeedContent } from '@/components/organisms/PostFeedContent';
import type {
  PostPageInfo_QueryFragmentFragment,
  PostsListTemplate_QueryFragmentFragment,
} from '@/gql/graphql';
import { useSuspenseQuery } from '@apollo/client/react';
import { useCallback, useRef, useTransition } from 'react';
import { GetPostsQuery } from './query';

const POSTS_PER_PAGE = 3;
// Fragment masking hides `posts` on `GetPostsQuery` at the type level, but it is
// present in the cached data at runtime. We unmask the shape here so the
// `fetchMore` merge can read/concat edges with full type safety.
type GetPostsData = {
  posts: PostsListTemplate_QueryFragmentFragment['posts'];
};

export default function ClientFeedPage() {
  const [isPending, startTransition] = useTransition();
  const isLoadingRef = useRef(false);
  const newPostsOffsetRef = useRef(0);

  const { fetchMore, data: query } = useSuspenseQuery(GetPostsQuery, {
    variables: { first: POSTS_PER_PAGE },
  });

  const handleLoadMore = useCallback(
    async (pageInfo: PostPageInfo_QueryFragmentFragment['pageInfo']) => {
      const info = pageInfo;
      if (isLoadingRef.current || !info?.hasNextPage || !info?.endCursor)
        return;

      isLoadingRef.current = true;

      startTransition(async () => {
        try {
          await fetchMore({
            variables: { first: POSTS_PER_PAGE, after: info.endCursor },
            updateQuery: (previousData, { fetchMoreResult }) => {
              const prev = previousData as unknown as GetPostsData;
              const next = fetchMoreResult as unknown as GetPostsData;

              if (!next.posts) return previousData;
              if (!prev.posts) return fetchMoreResult;

              return {
                ...previousData,
                posts: {
                  ...next.posts,
                  edges: [
                    ...(prev.posts.edges ?? []),
                    ...(next.posts.edges ?? []),
                  ],
                },
              };
            },
          });
        } finally {
          isLoadingRef.current = false;
        }
      });
    },
    [fetchMore],
  );

  return (
    <PostFeedContent
      query={query}
      loadingMore={isPending}
      newPostsOffset={newPostsOffsetRef.current}
      onLoadMore={handleLoadMore}
    />
  );
}
