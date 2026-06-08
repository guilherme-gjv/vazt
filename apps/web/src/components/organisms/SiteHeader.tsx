'use client';

import dynamic from 'next/dynamic';

const NavBar = dynamic(
  () => import('../molecules/NavBar').then((m) => ({ default: m.NavBar })),
  { ssr: false, loading: () => <div className="h-16" /> },
);

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <NavBar />
    </header>
  );
}
