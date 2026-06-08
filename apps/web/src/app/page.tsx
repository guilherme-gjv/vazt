import { Suspense } from 'react';

import { PostsListTemplateSkeleton } from '@/components/templates/PostsListTemplate/Skeleton';
import ClientFeedPage from './client-page';
import { SiteHeader } from '@/components/organisms/SiteHeader';
import HeroSection from '@/components/organisms/HeroSection';
import SiteFooter from '@/components/organisms/SiteFooter';

export default function FeedPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <SiteHeader />
      <HeroSection />
      <Suspense fallback={<PostsListTemplateSkeleton />}>
        <ClientFeedPage />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
