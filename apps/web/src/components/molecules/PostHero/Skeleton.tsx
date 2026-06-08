import { Skeleton } from '@/components/ui/skeleton';

export function PostHeroSkeleton() {
  return (
    <section className="relative overflow-hidden border-b border-gray-100">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-white" />

      <div className="relative max-w-4xl mx-auto px-4 md:px-6 py-14 md:py-20">
        <Skeleton className="h-7 w-36 rounded-full mb-6" />

        <div className="space-y-3">
          <Skeleton className="h-12 w-full max-w-3xl" />
          <Skeleton className="h-12 w-5/6 max-w-2xl" />
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Skeleton className="h-7 w-24 rounded-full" />
          <Skeleton className="h-7 w-20 rounded-full" />
          <Skeleton className="h-7 w-28 rounded-full" />
          <Skeleton className="h-7 w-16 rounded-full" />
        </div>

        <Skeleton className="mt-8 aspect-video w-full rounded-2xl" />

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="flex items-center gap-4">
            <Skeleton className="size-14 rounded-full" />

            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-3 w-52" />
            </div>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2">
              <Skeleton className="size-4 rounded-sm" />
              <Skeleton className="h-4 w-40" />
            </div>

            <div className="w-1 h-1 rounded-full bg-gray-300" />

            <div className="flex items-center gap-2">
              <Skeleton className="size-4 rounded-sm" />
              <Skeleton className="h-4 w-16" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
