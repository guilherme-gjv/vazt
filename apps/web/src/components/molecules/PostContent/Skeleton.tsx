import { Skeleton } from '@/components/ui/skeleton';

export function PostContentSkeleton() {
  return (
    <div className="max-w-none space-y-8 animate-pulse">
      {/* Intro */}
      <div className="space-y-4">
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-6 w-[96%]" />
        <Skeleton className="h-6 w-[92%]" />
        <Skeleton className="h-6 w-[88%]" />
      </div>

      {/* Heading */}
      <Skeleton className="h-12 w-2/3 mt-16" />

      {/* Paragraphs */}
      <div className="space-y-4">
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-6 w-[95%]" />
        <Skeleton className="h-6 w-[90%]" />
        <Skeleton className="h-6 w-[97%]" />
        <Skeleton className="h-6 w-[82%]" />
      </div>

      {/* Image */}
      <Skeleton className="w-full aspect-video rounded-[28px] mt-10" />

      {/* Another heading */}
      <Skeleton className="h-10 w-1/2 mt-16" />

      {/* More paragraphs */}
      <div className="space-y-4">
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-6 w-[93%]" />
        <Skeleton className="h-6 w-[89%]" />
        <Skeleton className="h-6 w-[96%]" />
      </div>

      {/* Code block */}
      <Skeleton className="w-full h-64 rounded-[28px] mt-10" />

      {/* Final paragraphs */}
      <div className="space-y-4 pt-6">
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-6 w-[94%]" />
        <Skeleton className="h-6 w-[85%]" />
      </div>
    </div>
  );
}
