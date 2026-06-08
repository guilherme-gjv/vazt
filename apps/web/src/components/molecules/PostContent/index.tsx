'use client';

import { graphql, FragmentType, useFragment } from '@/gql';
import { stripReadingTime } from '@/lib/utils/stripReadingTime';

export const PostContent_PostFragment = graphql(/* GraphQL */ `
  fragment PostContent_PostFragment on Post {
    content
  }
`);

interface PostContentProps {
  post: FragmentType<typeof PostContent_PostFragment>;
}

export function PostContent({ post: postFragment }: PostContentProps) {
  const post = useFragment(PostContent_PostFragment, postFragment);

  return (
    <article
      className="
        prose
        prose-neutral
        max-w-none

        text-[18px]
        lg:text-[21px]

        leading-[1.9]
        lg:leading-[2]

        tracking-[0.0025em]

        antialiased

        prose-headings:font-black
        prose-headings:text-gray-950
        prose-headings:tracking-[-0.03em]

        prose-h1:text-5xl
        prose-h1:leading-[1.05]

        prose-h2:text-4xl
        prose-h2:mt-20
        prose-h2:mb-8

        prose-h3:text-3xl
        prose-h3:mt-16
        prose-h3:mb-6

        prose-p:text-gray-700
        prose-p:leading-[1.95]
        prose-p:my-8

        prose-a:text-orange-500
        prose-a:font-semibold
        prose-a:no-underline
        hover:prose-a:text-orange-600

        prose-strong:text-gray-950
        prose-strong:font-semibold

        prose-code:text-orange-600
        prose-code:bg-orange-50
        prose-code:px-2
        prose-code:py-1
        prose-code:rounded-lg
        prose-code:text-[0.9em]
        prose-code:before:content-none
        prose-code:after:content-none

        prose-pre:bg-[#0B1020]
        prose-pre:border
        prose-pre:border-gray-800
        prose-pre:rounded-[28px]

        prose-blockquote:border-orange-500
        prose-blockquote:text-gray-700
        prose-blockquote:italic

        prose-img:rounded-[28px]
        prose-img:shadow-2xl
      "
      dangerouslySetInnerHTML={{
        __html: stripReadingTime(post.content || ''),
      }}
    />
  );
}
