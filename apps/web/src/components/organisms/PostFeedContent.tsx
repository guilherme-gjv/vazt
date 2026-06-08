'use client';

import { PostList } from '@/components/organisms/PostList';
import { PostPageInfo } from '@/components/organisms/PostPageInfo';
import { FragmentType, graphql, useFragment } from '@/gql';
import { PostPageInfo_QueryFragmentFragment } from '@/gql/graphql';

export const PostsFeedContent_QueryFragment = graphql(`
  fragment PostsFeedContent_QueryFragment on Query {
    posts(first: $first, after: $after) {
      ...PostPageInfo_QueryFragment
      edges {
        node {
          ...PostListItem_PostFragment
        }
      }
    }
  }
`);

interface PostFeedContentProps {
  query: FragmentType<typeof PostsFeedContent_QueryFragment>;
  loadingMore?: boolean;
  newPostsOffset?: number;
  onLoadMore?: (
    pageInfo: PostPageInfo_QueryFragmentFragment['pageInfo'],
  ) => void;
}

export function PostFeedContent({
  query: data,
  loadingMore = false,
  newPostsOffset = 0,
  onLoadMore,
}: PostFeedContentProps) {
  const query = useFragment(PostsFeedContent_QueryFragment, data);

  const posts =
    query.posts?.edges
      ?.map((edge) => edge?.node)
      .filter((node): node is NonNullable<typeof node> => node != null) ?? [];

  return (
    <main className="max-w-6xl mx-auto w-full px-4 md:px-6 py-10 md:py-16 lg:py-20 flex-grow">
      <PostList posts={posts} newPostsOffset={newPostsOffset} />

      {query.posts && (
        <PostPageInfo
          query={query.posts}
          loadingMore={loadingMore}
          onLoadMore={onLoadMore}
        />
      )}
    </main>
  );
}
