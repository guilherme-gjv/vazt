'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/atoms/Card';
import { NextLink } from '@/components/atoms/NextLink';
import { PostSnippet } from '@/components/atoms/PostSnippet';
import { FragmentType, graphql, useFragment } from '@/gql';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { AuthorCardFooter } from '../AuthorCardFooter';

export const PostCard_PostFragment = graphql(/* GraphQL */ `
  fragment PostCard_PostFragment on Post {
    databaseId
    title
    featuredImage {
      node {
        sourceUrl
        altText
      }
    }
    author {
      node {
        ...AuthorCardFooter_UserFragment
      }
    }
    ...PostSnippet_PostFragment
  }
`);

type PostCardProps = {
  post: FragmentType<typeof PostCard_PostFragment>;
};

export function PostCard(props: PostCardProps) {
  const post = useFragment(PostCard_PostFragment, props.post);
  const featuredImage = post.featuredImage?.node;

  return (
    <Card className="group h-full flex flex-col bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 hover:-translate-y-1">
      <NextLink
        href={`/posts/${post.databaseId}`}
        className="flex flex-col flex-grow"
      >
        <div className="relative w-full aspect-video bg-gray-100">
          <div className="absolute top-0 left-0 right-0 h-1.5 z-10 bg-gradient-to-r from-orange-400 to-orange-500" />
          <Image
            src={
              featuredImage?.sourceUrl || '/images/default_featured_image.png'
            }
            alt={featuredImage?.altText || post.title || 'Imagem do Post'}
            fill
            className="object-cover"
          />
        </div>
        <CardHeader className="px-4 pt-3">
          <CardTitle className="text-base font-bold text-gray-900 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2 leading-tight">
            {post.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 pt-2 pb-3 flex-grow">
          <div className="text-xs text-gray-500 leading-relaxed line-clamp-2">
            <PostSnippet post={post} maxLength={80} />
          </div>
          <div className="mt-2 flex items-center text-orange-500 text-xs font-bold gap-1">
            Ler{' '}
            <ArrowRight className="size-3 group-hover:translate-x-1 transition-transform" />
          </div>
        </CardContent>
      </NextLink>
      {post.author?.node && <AuthorCardFooter user={post.author.node} />}
    </Card>
  );
}
