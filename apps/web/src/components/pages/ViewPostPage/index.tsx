import { PreloadQuery } from '@/lib/apollo-client';
import { ViewPostTemplate_Query } from './queries';
import { Suspense } from 'react';
import ClientViewPostPage from './ClientViewPostPage';
import ViewPostTemplateSkeleton from '@/components/templates/ViewPostTemplate/Skeleton';

export default async function ViewPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <PreloadQuery query={ViewPostTemplate_Query} variables={{ id }}>
      {(queryRef) => (
        <Suspense fallback={<ViewPostTemplateSkeleton />}>
          <ClientViewPostPage queryRef={queryRef} />
        </Suspense>
      )}
    </PreloadQuery>
  );
}
