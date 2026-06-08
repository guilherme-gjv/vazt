'use client';

import { useEffect, useRef } from 'react';

import { FragmentType, graphql, useFragment } from '@/gql';
import { PostPageInfo_QueryFragmentFragment } from '@/gql/graphql';

export const PostPageInfo_QueryFragment = graphql(`
  fragment PostPageInfo_QueryFragment on RootQueryToPostConnection {
    pageInfo {
      hasNextPage
      endCursor
    }
  }
`);

interface PostPageInfoProps {
  query: FragmentType<typeof PostPageInfo_QueryFragment>;
  loadingMore?: boolean;
  onLoadMore?: (
    pageInfo: PostPageInfo_QueryFragmentFragment['pageInfo'],
  ) => void;
}

export function PostPageInfo({
  query,
  loadingMore = false,
  onLoadMore,
}: PostPageInfoProps) {
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const onLoadMoreRef = useRef(onLoadMore);
  onLoadMoreRef.current = onLoadMore;

  const pageInfo = useFragment(PostPageInfo_QueryFragment, query)?.pageInfo;

  const pageInfoRef = useRef(pageInfo);
  pageInfoRef.current = pageInfo;

  useEffect(() => {
    const element = sentinelRef.current;
    if (!element || loadingMore) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !loadingMore) {
          onLoadMoreRef.current?.(pageInfoRef.current);
        }
      },
      { root: null, rootMargin: '50px', threshold: 0 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [loadingMore]);
  if (!pageInfo) {
    return null;
  }

  return (
    <div ref={sentinelRef} className="flex justify-center py-10 min-h-[60px]">
      {loadingMore && (
        <span className="text-sm text-gray-500">Carregando mais posts...</span>
      )}
    </div>
  );
}
