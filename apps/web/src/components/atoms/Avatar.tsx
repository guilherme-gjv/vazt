'use client';

import React from 'react';

import {
  Avatar as ShadcnAvatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';

import { graphql, FragmentType, useFragment } from '@/gql';

export { ShadcnAvatar as Avatar, AvatarImage, AvatarFallback };

export const AvatarWithFallback_UserFragment = graphql(/* GraphQL */ `
  fragment AvatarWithFallback_UserFragment on User {
    name
    image
  }
`);

interface AvatarWithFallbackProps {
  user: FragmentType<typeof AvatarWithFallback_UserFragment>;
  className?: string;
}

export function AvatarWithFallback({
  user: userFragment,
  className,
}: AvatarWithFallbackProps) {
  const user = useFragment(AvatarWithFallback_UserFragment, userFragment);

  const username = user?.name || 'Anonymous';

  return (
    <ShadcnAvatar className={className}>
      <AvatarImage
        src={user?.image || `https://robohash.org/${user?.name}?set=set4`}
        alt={username}
      />
    </ShadcnAvatar>
  );
}
