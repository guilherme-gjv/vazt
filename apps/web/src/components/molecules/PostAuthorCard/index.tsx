'use client';


import { Card, CardContent } from '@/components/atoms/Card';

import { AvatarWithFallback } from '@/components/atoms/Avatar';

import { NextLink } from '@/components/atoms/NextLink';
import { FragmentType, graphql, useFragment } from '@/gql';

export const PostAuthorCard_UserFragment = graphql(/* GraphQL */ `
  fragment PostAuthorCard_UserFragment on User {
    databaseId
    name
    email

    ...AvatarWithFallback_UserFragment
  }
`);

interface PostAuthorCardProps {
  user: FragmentType<typeof PostAuthorCard_UserFragment>;
}

export function PostAuthorCard({ user: userFragment }: PostAuthorCardProps) {
  const user = useFragment(PostAuthorCard_UserFragment, userFragment);

  const username = user.name || 'Anonymous';

  return (
    <Card className="bg-gray-50/80 border border-gray-100 rounded-3xl">
      <CardContent className="p-6 md:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <NextLink href={`/authors/${user.databaseId}`}>
            <AvatarWithFallback
              user={user}
              className="size-16 ring-4 ring-white shadow-md"
            />
          </NextLink>

          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-widest font-bold text-orange-500">
              Author
            </span>

            <NextLink
              href={`/authors/${user.databaseId}`}
              className="text-xl font-extrabold text-gray-900 mt-1 hover:text-orange-500 transition-colors"
            >
              {username}
            </NextLink>

            <p className="text-sm text-gray-500 mt-1">{user.email}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
