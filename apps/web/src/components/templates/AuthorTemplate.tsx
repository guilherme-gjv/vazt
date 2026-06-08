'use client';

import { useQuery } from '@apollo/client/react';
import { Search } from 'lucide-react';

import { graphql } from '@/gql';
import { AvatarWithFallback } from '@/components/atoms/Avatar';
import { PostCard } from '@/components/molecules/PostCard';
import { SiteHeader } from '@/components/organisms/SiteHeader';
import SiteFooter from '@/components/organisms/SiteFooter';

const AuthorTemplate_Query = graphql(/* GraphQL */ `
  query AuthorTemplate_Query($authorId: Int!) {
    users(where: { include: [$authorId] }) {
      nodes {
        name
        email
        description
        ...AvatarWithFallback_UserFragment
        posts {
          nodes {
            databaseId
            ...PostCard_PostFragment
          }
        }
      }
    }
  }
`);

interface AuthorTemplateProps {
  authorId: number;
}

export default function AuthorTemplate({ authorId }: AuthorTemplateProps) {
  const { data, loading, error } = useQuery(AuthorTemplate_Query, {
    variables: { authorId },
  });

  const author = data?.users?.nodes?.[0];

  if (loading) {
    return null;
  }

  if (error || !author) {
    return null;
  }

  const posts = author.posts?.nodes ?? [];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <SiteHeader />

      <section className="relative overflow-hidden border-b border-gray-100">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-white" />

        <div className="relative max-w-4xl mx-auto px-4 md:px-6 py-14 md:py-20">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <AvatarWithFallback
              user={author}
              className="size-24 ring-4 ring-white shadow-lg"
            />

            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-widest font-bold text-orange-500">
                Author
              </span>

              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
                {author.name || 'Anonymous'}
              </h1>

              {author.email && (
                <p className="text-sm text-gray-500">{author.email}</p>
              )}

              {author.description && (
                <p className="text-gray-600 text-sm mt-2 max-w-xl leading-relaxed">
                  {author.description}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto w-full px-4 md:px-6 py-10 md:py-16 lg:py-20 flex-grow">
        <div className="space-y-8 md:space-y-12">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
              Posts
            </h2>
            <div className="w-12 h-1.5 bg-orange-500 rounded-full" />
          </div>

          {posts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 md:py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200 px-4">
              <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                <Search className="size-8 text-gray-300" />
              </div>
              <p className="text-center font-medium text-gray-400">
                Este autor ainda não publicou nenhum post.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
              {posts.map((post) => (
                <PostCard key={post.databaseId} post={post} />
              ))}
            </div>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
