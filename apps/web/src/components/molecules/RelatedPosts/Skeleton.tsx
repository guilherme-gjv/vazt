import { Skeleton } from '@/components/ui/skeleton';
import { PostCardSkeleton } from '../PostCard/Skeleton';

export function RelatedPostsSkeleton() {
  return (
    <section className="mt-16 pt-12 border-t border-gray-100">
      <Skeleton className="h-8 w-56 mb-8" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <PostCardSkeleton />
        <PostCardSkeleton />
        <PostCardSkeleton />
      </div>
    </section>
  );
}
