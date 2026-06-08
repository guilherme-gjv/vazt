'use client';

import { SiteHeader } from '@/components/organisms/SiteHeader';
import { PageHeader } from '@/components/molecules/PageHeader';
import { PostList } from '@/components/organisms/PostList';
import { graphql } from '@/gql';
import { useQuery } from '@apollo/client/react';
import { NextLink } from '@/components/atoms/NextLink';

const MyPosts_Query = graphql(/* GraphQL */ `
  query MyPosts_Query {
    me {
      posts {
        edges {
          node {
            ...PostListItem_PostFragment
          }
        }
      }
    }
  }
`);

export default function MyPosts() {
  const { data, loading, error } = useQuery(MyPosts_Query);

  const isUnauthorized = error?.message === 'Unauthorized';

  const hasNoPosts =
    isUnauthorized || (data?.me && data.me.posts?.edges?.length === 0);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <SiteHeader />
      <main className="max-w-6xl mx-auto w-full px-6 py-16 flex-grow">
        <PageHeader title="Meus Posts" subtitle="Gerenciar meus posts." />

        <div className="mt-10">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-64 bg-gray-100 rounded-3xl" />
              ))}
            </div>
          ) : error && !isUnauthorized ? (
            <div className="py-20 text-center text-red-500 bg-red-50 rounded-3xl border border-red-100">
              <p className="font-bold">Erro ao carregar posts</p>
              <p className="text-sm opacity-70">{error.message}</p>
            </div>
          ) : data?.me?.posts?.edges?.length ? (
            <PostList posts={data.me.posts.edges.map((edge) => edge?.node)} />
          ) : (
            <div className="flex flex-col items-center justify-center py-32 bg-gray-50 rounded-3xl border border-dashed border-gray-200 animate-fade-in-up">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {hasNoPosts
                  ? 'Sem posts ainda'
                  : !data?.me
                    ? 'Faça login para ver seus posts'
                    : 'Nenhum post encontrado'}
              </h3>

              {hasNoPosts ? (
                <>
                  <p className="text-center max-w-sm font-medium text-gray-400 mb-8">
                    Você ainda não criou nenhum post. Comece a compartilhar suas
                    ideias agora mesmo!
                  </p>
                  <NextLink
                    href="/dashboard/posts/new"
                    className="bg-orange-500 text-white text-xs font-bold px-8 py-3 rounded-full hover:bg-orange-600 transition-all duration-200 shadow-lg shadow-orange-200 active:scale-95 inline-flex items-center justify-center"
                  >
                    Novo Post
                  </NextLink>
                </>
              ) : (
                !data?.me && (
                  <p className="text-center max-w-sm font-medium text-gray-400">
                    Sua sessão pode ter expirado.
                  </p>
                )
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
