'use client';

import HeroSection from '@/components/organisms/HeroSection';
import { PostList } from '@/components/organisms/PostList';
import { PostPageInfo } from '@/components/organisms/PostPageInfo';
import SiteFooter from '@/components/organisms/SiteFooter';
import { SiteHeader } from '@/components/organisms/SiteHeader';
import { FragmentType, graphql, useFragment } from '@/gql';

export const PostsListTemplate_QueryFragment = graphql(`
  fragment PostsListTemplate_QueryFragment on Query {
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

interface PostsListTemplateProps {
  query: FragmentType<typeof PostsListTemplate_QueryFragment>;
  loadingMore?: boolean;
  newPostsOffset?: number;
  onLoadMore?: (pageInfo: any) => void;
}

export function PostsListTemplate({
  query: data,
  loadingMore = false,
  newPostsOffset = 0,
  onLoadMore,
}: PostsListTemplateProps) {
  const query = useFragment(PostsListTemplate_QueryFragment, data);

  const posts =
    query.posts?.edges
      ?.map((edge) => edge?.node)
      .filter((node): node is NonNullable<typeof node> => node != null) ?? [];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <SiteHeader />
      <HeroSection />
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
      <SiteFooter />
    </div>
  );
}
