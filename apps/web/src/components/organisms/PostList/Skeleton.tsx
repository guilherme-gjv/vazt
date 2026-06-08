import { PostCardSkeleton } from '@/components/molecules/PostCard/Skeleton';
import { Skeleton } from '@/components/ui/skeleton';

export function PostListSkeleton() {
  return (
    <div className="space-y-8 md:space-y-12">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-9 w-40" />

        <Skeleton className="w-12 h-1.5 rounded-full" />

        <Skeleton className="h-4 w-80 max-w-full mt-1" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
        {Array.from({ length: 3 }).map((_, index) => (
          <PostCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}
