'use client';

import React from 'react';

import { CardContent } from '@/components/atoms/Card';

import { graphql, FragmentType, useFragment } from '@/gql';
import { PostAuthorCard } from '@/components/molecules/PostAuthorCard';
import { RelatedPosts } from '@/components/molecules/RelatedPosts';
import { PostContent } from '@/components/molecules/PostContent';
import { PostHero } from '@/components/molecules/PostHero';

export const ViewPostSection_PostFragment = graphql(/* GraphQL */ `
  fragment ViewPostSection_PostFragment on Post {
    ...PostContent_PostFragment
    ...PostHero_PostFragment
    ...RelatedPosts_PostFragment

    author {
      node {
        ...PostAuthorCard_UserFragment
      }
    }
  }
`);

interface ViewPostSectionProps {
  post: FragmentType<typeof ViewPostSection_PostFragment>;
}

export default function ViewPostSection({
  post: postFragment,
}: ViewPostSectionProps) {
  const post = useFragment(ViewPostSection_PostFragment, postFragment);

  return (
    <>
      <PostHero post={post} />

      <main className="flex-grow">
        <div className="max-w-5xl mx-auto px-6 md:px-8 lg:px-10 pb-12 md:pb-20">
          <CardContent className="pb-7 md:pb-12 lg:pb-16 xl:pb-20">
            <PostContent post={post} />
          </CardContent>

          {post.author?.node && (
            <div className="mt-10">
              <PostAuthorCard user={post.author.node} />
            </div>
          )}

          <RelatedPosts post={post} />
        </div>
      </main>
    </>
  );
}
