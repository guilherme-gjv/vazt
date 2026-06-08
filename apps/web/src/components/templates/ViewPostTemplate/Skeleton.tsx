import { SiteHeader } from '@/components/organisms/SiteHeader';
import ViewPostSectionSkeleton from '@/components/organisms/ViewPostSection/Skeleton';

export default function ViewPostTemplateSkeleton() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <SiteHeader />

      <ViewPostSectionSkeleton />
    </div>
  );
}
