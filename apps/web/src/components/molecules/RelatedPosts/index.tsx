'use client';

import React from 'react';
import { graphql, FragmentType, useFragment } from '@/gql';
import { PostCard } from '../PostCard';

export const RelatedPosts_PostFragment = graphql(/* GraphQL */ `
  fragment RelatedPosts_PostFragment on Post {
    databaseId
    categories {
      nodes {
        posts(first: 3) {
          nodes {
            databaseId
            ...PostCard_PostFragment
          }
        }
      }
    }
  }
`);

interface RelatedPostsProps {
  post: FragmentType<typeof RelatedPosts_PostFragment>;
}

export function RelatedPosts({ post: postFragment }: RelatedPostsProps) {
  const post = useFragment(RelatedPosts_PostFragment, postFragment);

  const seen = new Set<number>();
  const relatedPosts = (post.categories?.nodes ?? [])
    .flatMap((cat) => cat.posts?.nodes ?? [])
    .filter((p) => {
      if (!p || p.databaseId === post.databaseId || seen.has(p.databaseId))
        return false;
      seen.add(p.databaseId);
      return true;
    })
    .slice(0, 3);

  if (relatedPosts.length === 0) return null;

  return (
    <section className="mt-16 pt-12 border-t border-gray-100">
      <h2 className="text-2xl font-bold text-gray-900 mb-8">
        Posts Relacionados
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {relatedPosts.map((relatedPost) => (
          <PostCard key={relatedPost.databaseId} post={relatedPost} />
        ))}
      </div>
    </section>
  );
}
