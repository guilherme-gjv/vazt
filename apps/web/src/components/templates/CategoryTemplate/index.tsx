'use client';

import { useEffect, useRef } from 'react';

import { SiteHeader } from '@/components/organisms/SiteHeader';
import SiteFooter from '@/components/organisms/SiteFooter';
import {
  PostList,
  PostListItem_PostFragment,
} from '@/components/organisms/PostList';
import { FragmentType, graphql, useFragment } from '@/gql';

export const CategoryTemplate_CategoryFragment = graphql(`
  fragment CategoryTemplate_CategoryFragment on Category {
    name
  }
`);

export const CategoryTemplate_PostsFragment = graphql(`
  fragment CategoryTemplate_PostsFragment on CategoryToPostConnection {
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      node {
        ...PostListItem_PostFragment
      }
    }
  }
`);

interface CategoryTemplateProps {
  category: FragmentType<typeof CategoryTemplate_CategoryFragment>;
  posts: FragmentType<typeof PostListItem_PostFragment>[];
  pageInfo?: { hasNextPage: boolean; endCursor: string | null } | null;
  loadingMore?: boolean;
  newPostsOffset?: number;
  onLoadMore?: () => void;
}

export function CategoryTemplate({
  category: categoryRef,
  posts,
  pageInfo,
  loadingMore = false,
  newPostsOffset = 0,
  onLoadMore,
}: CategoryTemplateProps) {
  const { name } = useFragment(CategoryTemplate_CategoryFragment, categoryRef);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const onLoadMoreRef = useRef(onLoadMore);
  onLoadMoreRef.current = onLoadMore;

  useEffect(() => {
    const element = sentinelRef.current;
    if (!element || loadingMore) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !loadingMore) {
          onLoadMoreRef.current?.();
        }
      },
      { root: null, rootMargin: '50px', threshold: 0 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [loadingMore]);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <SiteHeader />

      <section className="relative overflow-hidden border-b border-gray-100">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-white" />
        <div className="relative max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16">
          <span className="text-xs uppercase tracking-widest font-bold text-orange-500">
            Categoria
          </span>
          <h1 className="mt-2 text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
            {name}
          </h1>
        </div>
      </section>

      <main className="max-w-6xl mx-auto w-full px-4 md:px-6 py-10 md:py-16 lg:py-20 flex-grow">
        <PostList posts={posts} newPostsOffset={newPostsOffset} />

        {pageInfo?.hasNextPage && (
          <div
            ref={sentinelRef}
            className="flex justify-center py-10 min-h-[60px]"
          >
            {loadingMore && (
              <span className="text-sm text-gray-500">
                Carregando mais posts...
              </span>
            )}
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
