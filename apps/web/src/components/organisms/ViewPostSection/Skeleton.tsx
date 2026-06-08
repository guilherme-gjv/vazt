import { CardContent } from '@/components/atoms/Card';
import { PostAuthorCardSkeleton } from '@/components/molecules/PostAuthorCard/Skeleton';
import { PostContentSkeleton } from '@/components/molecules/PostContent/Skeleton';
import { PostHeroSkeleton } from '@/components/molecules/PostHero/Skeleton';
import { RelatedPostsSkeleton } from '@/components/molecules/RelatedPosts/Skeleton';

export default function ViewPostSectionSkeleton() {
  return (
    <>
      <PostHeroSkeleton />

      <main className="flex-grow">
        <div className="max-w-5xl mx-auto px-6 md:px-8 lg:px-10 pb-12 md:pb-20">
          <CardContent className="pb-7 md:pb-12 lg:pb-16 xl:pb-20">
            <PostContentSkeleton />
          </CardContent>

          <div className="mt-10">
            <PostAuthorCardSkeleton />
          </div>

          <RelatedPostsSkeleton />
        </div>
      </main>
    </>
  );
}
