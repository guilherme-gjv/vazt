'use client';

import { NextLink } from '../atoms/NextLink';
import { PageHeader } from '../molecules/PageHeader';
import { CreatePostForm } from '../organisms/CreatePostForm';
import { SiteHeader } from '../organisms/SiteHeader';

export function CreatePostTemplate() {
  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col">
      <SiteHeader />
      <main className="max-w-8xl mx-auto w-full px-4 md:px-6 py-10 md:py-16 flex-grow">
        <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 animate-fade-in-up">
          <NextLink href="/" className="hover:text-orange-500 transition-colors">
            Feed
          </NextLink>
          <span>/</span>
          <span className="text-gray-900">Novo Post</span>
        </div>
        <PageHeader
          title="Criar Novo Post"
          subtitle="Use o editor para criar seu post."
        />
        <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <CreatePostForm />
        </div>
      </main>
    </div>
  );
}
