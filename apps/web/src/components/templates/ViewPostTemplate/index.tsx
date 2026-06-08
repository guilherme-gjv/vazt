'use client';

import { FragmentType } from '@/gql';
import ViewPostSection, {
  ViewPostSection_PostFragment,
} from '@/components/organisms/ViewPostSection';
import { SiteHeader } from '@/components/organisms/SiteHeader';

interface ViewPostTemplateProps {
  post: FragmentType<typeof ViewPostSection_PostFragment>;
}

export default function ViewPostTemplate({ post }: ViewPostTemplateProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <SiteHeader />

      <ViewPostSection post={post} />
    </div>
  );
}
