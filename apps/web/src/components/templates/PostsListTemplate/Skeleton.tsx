import { PostListSkeleton } from '@/components/organisms/PostList/Skeleton';

export function PostsListTemplateSkeleton() {
  return (
      <main className="max-w-6xl mx-auto w-full px-4 md:px-6 py-10 md:py-16 lg:py-20 flex-grow">
        <PostListSkeleton />
        <div className="flex justify-center py-10 min-h-[60px]">
          <div className="flex items-center gap-2">
            <div className="size-2 rounded-full bg-gray-300 animate-bounce" />
            <div className="size-2 rounded-full bg-gray-300 animate-bounce [animation-delay:120ms]" />
            <div className="size-2 rounded-full bg-gray-300 animate-bounce [animation-delay:240ms]" />
          </div>
        </div>
      </main>
  );
}
