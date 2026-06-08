import React from 'react';
import { SiteHeader } from '../organisms/SiteHeader';
import { PageHeader } from '../molecules/PageHeader';
import { ConsentForm } from '../organisms/ConsentForm';

export function OAuthConsentTemplate() {
  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col">
      <SiteHeader />
      <main className="max-w-lg mx-auto w-full px-4 md:px-6 py-10 md:py-16 flex-grow">
        <PageHeader
          title="Authorize Application"
          subtitle="Review what this application wants to access."
        />
        <ConsentForm />
      </main>
    </div>
  );
}
