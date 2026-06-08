import { Card, CardHeader, CardContent } from '@/components/atoms/Card';

import { Skeleton } from '@/components/ui/skeleton';

export function PostCardSkeleton() {
  return (
    <Card className="h-full flex flex-col bg-white border border-gray-100 rounded-2xl overflow-hidden">
      <div className="flex flex-col flex-grow">
        <div className="relative w-full aspect-video bg-gray-100">
          <div className="absolute top-0 left-0 right-0 h-1.5 z-10 bg-gradient-to-r from-orange-400 to-orange-500" />

          <Skeleton className="absolute inset-0 rounded-none" />
        </div>

        <CardHeader className="px-4 pt-3 space-y-2">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-5/6" />
        </CardHeader>

        <CardContent className="px-4 pt-2 pb-3 flex-grow">
          <div className="space-y-2">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-4/5" />
          </div>

          <div className="mt-4 flex items-center gap-2">
            <Skeleton className="h-3 w-10" />
            <Skeleton className="size-3 rounded-sm" />
          </div>
        </CardContent>
      </div>

      <div className="border-t border-gray-100 px-4 py-3 flex items-center gap-3">
        <Skeleton className="size-9 rounded-full" />

        <div className="flex flex-col gap-2">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
    </Card>
  );
}
