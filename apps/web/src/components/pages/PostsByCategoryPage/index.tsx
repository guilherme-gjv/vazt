import { Suspense } from 'react';

import { PreloadQuery } from '@/lib/apollo-client';
import { GetPostsByCategory } from './queries';
import ClientPostsByCategoryPage from './ClientPostsByCategoryPage';
import { CategoryTemplateSkeleton } from '@/components/templates/CategoryTemplate/Skeleton';

export default async function PostsByCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <PreloadQuery query={GetPostsByCategory} variables={{ id, first: 3 }}>
      {(queryRef) => (
        <Suspense fallback={<CategoryTemplateSkeleton />}>
          <ClientPostsByCategoryPage queryRef={queryRef} />
        </Suspense>
      )}
    </PreloadQuery>
  );
}
