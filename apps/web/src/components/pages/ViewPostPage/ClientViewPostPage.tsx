'use client';

import ViewPostTemplate from '@/components/templates/ViewPostTemplate';
import { notFound } from 'next/navigation';
import { QueryRef, useReadQuery } from '@apollo/client/react';
import type { ViewPostTemplate_QueryQuery } from '@/gql/graphql';

interface ClientViewPostPageProps {
  queryRef: QueryRef<ViewPostTemplate_QueryQuery>;
}

export default function ClientViewPostPage({
  queryRef,
}: ClientViewPostPageProps) {
  const { data } = useReadQuery(queryRef);

  if (!data?.post) {
    notFound();
  }

  return <ViewPostTemplate post={data.post} />;
}
