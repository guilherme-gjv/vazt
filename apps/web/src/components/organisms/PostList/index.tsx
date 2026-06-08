'use client';

import { NextLink } from '@/components/atoms/NextLink';
import { Paragraph } from '@/components/atoms/Typography';
import { PostCard } from '@/components/molecules/PostCard';
import { FragmentType, graphql, useFragment } from '@/gql';
import { Search } from 'lucide-react';

type PostListProps = {
  posts: FragmentType<typeof PostListItem_PostFragment>[];
  newPostsOffset?: number;
};

export function PostList({ posts, newPostsOffset = 0 }: PostListProps) {
  return (
    <div className="space-y-8 md:space-y-12">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
          Posts
        </h2>
        <div className="w-12 h-1.5 bg-orange-500 rounded-full" />
        <p className="text-gray-500 text-sm font-medium mt-1">
          Confira os posts da JuncoSoft.
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 md:py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200 px-4">
          <div className="bg-white p-4 rounded-full shadow-sm mb-4">
            <Search className="size-8 text-gray-300" />
          </div>
          <Paragraph className="text-center font-medium text-gray-400">
            Sem posts ainda. Seja o primeiro a compartilhar uma história!
          </Paragraph>
          <NextLink
            href="/dashboard/posts/new"
            className="mt-6 bg-orange-500 text-white text-sm font-bold px-6 py-2.5 rounded-full hover:bg-orange-600 transition-colors"
          >
            Novo Post
          </NextLink>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {posts.map((node, index) => {
            const { databaseId } = useFragment(PostListItem_PostFragment, node);
            return (
              <PostListItem
                key={databaseId}
                post={node}
                index={index}
                newPostsOffset={newPostsOffset}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
export const PostListItem_PostFragment = graphql(/* GraphQL */ `
  fragment PostListItem_PostFragment on Post {
    databaseId
    ...PostCard_PostFragment
  }
`);

function PostListItem({
  post,
  index,
  newPostsOffset,
}: {
  post: FragmentType<typeof PostListItem_PostFragment>;
  index: number;
  newPostsOffset: number;
}) {
  const node = useFragment(PostListItem_PostFragment, post);

  const isNew = index >= newPostsOffset;
  return (
    <div
      className={isNew ? 'animate-card-new' : undefined}
      style={
        isNew
          ? {
              transitionDelay: `${(index - newPostsOffset) * 80}ms`,
            }
          : undefined
      }
    >
      <PostCard post={node} />
    </div>
  );
}
