'use client';

import React from 'react';
import { graphql, useFragment, FragmentType } from '@/gql';
import { convert } from 'html-to-text';

export const PostSnippet_PostFragment = graphql(/* GraphQL */ `
  fragment PostSnippet_PostFragment on Post {
    content
  }
`);

interface PostSnippetProps {
  post: FragmentType<typeof PostSnippet_PostFragment>;
  maxLength?: number;
}

export function PostSnippet({
  post: postProp,
  maxLength = 50,
}: PostSnippetProps) {
  const post = useFragment(PostSnippet_PostFragment, postProp);

  if (!post?.content) return null;

  const rawText = convert(post.content, {
    wordwrap: false,
    selectors: [
      { selector: 'a', options: { ignoreHref: true } },
      { selector: 'img', format: 'skip' },
    ],
  });

  const plainText = rawText
    .replace(/^Reading Time:.*?\n/i, '')
    .replace(/^Reading Time:.*?(minute|minutes)/i, '')
    .trim();

  const truncatedText =
    plainText.length > maxLength
      ? plainText.substring(0, maxLength).trim() + '...'
      : plainText;

  return <>{truncatedText}</>;
}
