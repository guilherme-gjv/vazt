import { Card, CardContent } from '@/components/atoms/Card';
import { Skeleton } from '@/components/ui/skeleton';

export function PostAuthorCardSkeleton() {
  return (
    <Card className="bg-gray-50/80 border border-gray-100 rounded-3xl">
      <CardContent className="p-6 md:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <Skeleton className="size-16 rounded-full ring-4 ring-white" />

          <div className="flex flex-col gap-2">
            <Skeleton className="h-3 w-16" />

            <Skeleton className="h-7 w-44" />

            <Skeleton className="h-4 w-56" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
