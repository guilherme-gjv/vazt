'use client';

import { useCallback, useMemo, useRef, useTransition } from 'react';
import {
  useQueryRefHandlers,
  useReadQuery,
  QueryRef,
} from '@apollo/client/react';
import { notFound } from 'next/navigation';

import {
  CategoryTemplate,
  CategoryTemplate_PostsFragment,
} from '@/components/templates/CategoryTemplate';
import { useFragment } from '@/gql';
import type {
  GetPostsByCategoryQuery,
  CategoryTemplate_PostsFragmentFragment,
} from '@/gql/graphql';

const POSTS_PER_PAGE = 3;

interface ClientPostsByCategoryPageProps {
  queryRef: QueryRef<GetPostsByCategoryQuery>;
}

export default function ClientPostsByCategoryPage({
  queryRef,
}: ClientPostsByCategoryPageProps) {
  const [isPending, startTransition] = useTransition();
  const isLoadingRef = useRef(false);
  const newPostsOffsetRef = useRef(0);

  const { fetchMore } = useQueryRefHandlers(queryRef);
  const { data: queryData } = useReadQuery(queryRef);

  if (!queryData.category) {
    notFound();
  }

  const postsConnection = useFragment(
    CategoryTemplate_PostsFragment,
    queryData.category.posts,
  );

  const posts = useMemo(
    () =>
      postsConnection?.edges
        ?.map((edge) => edge?.node)
        .filter((node): node is NonNullable<typeof node> => node != null) ?? [],
    [postsConnection],
  );

  const pageInfo = postsConnection?.pageInfo;

  const pageInfoRef = useRef(pageInfo);
  pageInfoRef.current = pageInfo;

  const postsLengthRef = useRef(0);
  postsLengthRef.current = posts.length;

  const handleLoadMore = useCallback(async () => {
    const info = pageInfoRef.current;
    if (isLoadingRef.current || !info?.hasNextPage || !info?.endCursor) return;

    isLoadingRef.current = true;
    newPostsOffsetRef.current = postsLengthRef.current;

    startTransition(async () => {
      try {
        type PostsConnection = NonNullable<
          NonNullable<GetPostsByCategoryQuery['category']>['posts']
        > &
          CategoryTemplate_PostsFragmentFragment;

        await fetchMore({
          variables: { first: POSTS_PER_PAGE, after: info.endCursor },
          updateQuery: (previousData, { fetchMoreResult }) => {
            if (!fetchMoreResult?.category?.posts) return previousData;

            const prev = (previousData.category?.posts ||
              []) as PostsConnection;
            const next = (fetchMoreResult.category?.posts ||
              []) as PostsConnection;

            return {
              ...previousData,
              category: {
                ...previousData.category,
                posts: {
                  ...next,
                  edges: [...prev.edges, ...next.edges],
                },
              },
            };
          },
        });
      } finally {
        isLoadingRef.current = false;
      }
    });
  }, [fetchMore]);

  return (
    <CategoryTemplate
      category={queryData.category}
      posts={posts}
      pageInfo={pageInfo}
      loadingMore={isPending}
      newPostsOffset={newPostsOffsetRef.current}
      onLoadMore={handleLoadMore}
    />
  );
}
