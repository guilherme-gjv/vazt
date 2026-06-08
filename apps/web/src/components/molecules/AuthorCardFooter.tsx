'use client';


import { AvatarWithFallback } from '@/components/atoms/Avatar';
import { CardFooter } from '@/components/atoms/Card';

import { FragmentType, graphql, useFragment } from '@/gql';
import { NextLink } from '../atoms/NextLink';

export const AuthorCardFooter_UserFragment = graphql(/* GraphQL */ `
  fragment AuthorCardFooter_UserFragment on User {
    databaseId
    name
    ...AvatarWithFallback_UserFragment
  }
`);

interface AuthorCardFooterProps {
  user: FragmentType<typeof AuthorCardFooter_UserFragment>;
}

export function AuthorCardFooter({
  user: userFragment,
}: AuthorCardFooterProps) {
  const user = useFragment(AuthorCardFooter_UserFragment, userFragment);

  const username = user.name || 'Anonymous';

  return (
    <NextLink
      href={`/authors/${user.databaseId}`}
      className="block hover:bg-gray-100/60 transition-colors"
    >
      <CardFooter className="px-4 py-2 border-t border-gray-800/5 bg-gray-50/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <AvatarWithFallback
            user={user}
            className="size-8 ring-2 ring-white shadow-sm"
          />

          <div className="flex flex-col">
            <span className="text-xs font-bold text-gray-900 leading-tight">
              {username}
            </span>

            <span className="text-[10px] text-gray-400 font-medium uppercase tracking-tighter">
              Author
            </span>
          </div>
        </div>
      </CardFooter>
    </NextLink>
  );
}
