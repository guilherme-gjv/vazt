import { PostListSkeleton } from '@/components/organisms/PostList/Skeleton';
import SiteFooter from '@/components/organisms/SiteFooter';
import { SiteHeader } from '@/components/organisms/SiteHeader';

export function CategoryTemplateSkeleton({
  categoryName,
}: {
  categoryName?: string;
}) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <SiteHeader />

      <section className="relative overflow-hidden border-b border-gray-100">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-white" />
        <div className="relative max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16">
          <span className="text-xs uppercase tracking-widest font-bold text-orange-500">
            Categoria
          </span>
          <h1 className="mt-2 text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
            {categoryName ?? (
              <span className="inline-block h-9 w-48 bg-gray-200 rounded animate-pulse" />
            )}
          </h1>
        </div>
      </section>

      <main className="max-w-6xl mx-auto w-full px-4 md:px-6 py-10 md:py-16 lg:py-20 flex-grow">
        <PostListSkeleton />
      </main>

      <SiteFooter />
    </div>
  );
}
