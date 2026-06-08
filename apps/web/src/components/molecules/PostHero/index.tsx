'use client';

import Image from 'next/image';

import { CalendarDays, Clock3 } from 'lucide-react';

import { AvatarWithFallback } from '@/components/atoms/Avatar';

import { NextLink } from '@/components/atoms/NextLink';
import { FragmentType, graphql, useFragment } from '@/gql';

export const PostHero_PostFragment = graphql(/* GraphQL */ `
  fragment PostHero_PostFragment on Post {
    title
    date
    dateGmt
    readingTime

    categories {
      nodes {
        databaseId
        name
      }
    }

    tags {
      nodes {
        databaseId
        name
      }
    }

    featuredImage {
      node {
        sourceUrl
        altText
      }
    }

    author {
      node {
        databaseId
        ...AvatarWithFallback_UserFragment
        email
        name
      }
    }
  }
`);

interface PostHeroProps {
  post: FragmentType<typeof PostHero_PostFragment>;
}

export function PostHero({ post: postFragment }: PostHeroProps) {
  const post = useFragment(PostHero_PostFragment, postFragment);

  const author = post.author?.node;
  const authorUsername = author?.name || 'Anonymous';
  const featuredImage = post.featuredImage?.node;

  return (
    <section className="relative overflow-hidden border-b border-gray-100">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-white" />

      <div className="relative max-w-4xl mx-auto px-4 md:px-6 py-14 md:py-20">
        <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 text-xs font-bold px-3 py-1 rounded-full mb-6">
          Post da Comunidade
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold tracking-tight text-gray-900 leading-tight max-w-4xl">
          {post.title}
        </h1>

        {post.categories?.nodes?.length || post.tags?.nodes?.length ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {post.categories?.nodes?.map((cat) => (
              <NextLink
                href={`/categories/${cat.databaseId}`}
                key={cat.databaseId}
                className="inline-flex items-center bg-orange-100 text-orange-700 text-xs font-semibold px-3 py-1 rounded-full"
              >
                {cat.name}
              </NextLink>
            ))}
            {post.tags?.nodes?.map((tag) => (
              <span
                key={tag.databaseId}
                className="inline-flex items-center bg-gray-100 text-gray-600 text-xs font-medium px-3 py-1 rounded-full"
              >
                #{tag.name}
              </span>
            ))}
          </div>
        ) : null}

        <div className="relative mt-8 rounded-2xl overflow-hidden bg-gray-100 aspect-video w-full">
          {featuredImage?.sourceUrl ? (
            <Image
              src={featuredImage.sourceUrl}
              alt={featuredImage.altText || post.title || ''}
              fill
              className="object-cover"
            />
          ) : (
            <Image
              src="/images/default_featured_image.png"
              alt={post.title || 'Imagem do Post'}
              fill
              className="object-cover"
            />
          )}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="flex items-center gap-4">
            {author && (
              <AvatarWithFallback
                user={author}
                className="size-14 ring-4 ring-white shadow-lg"
              />
            )}

            <div className="flex flex-col">
              <NextLink
                href={`/authors/${author?.databaseId}`}
                className="text-sm font-bold text-gray-900 hover:text-orange-500 transition-colors"
              >
                {authorUsername}
              </NextLink>

              <span className="text-sm text-gray-500">{author?.email}</span>
            </div>
          </div>

          <div className="flex items-center gap-5 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <CalendarDays className="size-4" />

              <span>
                {post.dateGmt
                  ? new Intl.DateTimeFormat('pt-BR', {
                      dateStyle: 'long',
                      timeStyle: 'short',
                      timeZone: 'America/Sao_Paulo',
                    }).format(new Date(post.dateGmt + 'Z'))
                  : '-'}
              </span>
            </div>

            <div className="w-1 h-1 rounded-full bg-gray-300" />

            <div className="flex items-center gap-2">
              <Clock3 className="size-4" />
              <span>{post.readingTime}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
