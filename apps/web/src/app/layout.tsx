import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './global.css';
import 'react-toastify/dist/ReactToastify.css';
import ApolloWrapper from '@/lib/apollo-client/ApolloWrapper';
import { Suspense } from 'react';
import LoadingViewTemplate from '@/components/templates/LoadingViewTemplate';
import { FloatingChat } from '@/components/organisms/FloatingChat';
import { ToastContainer } from 'react-toastify';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

const baseUrl =
  process.env.NEXT_PUBLIC_WEB_BASE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'JuncoSoft',
    template: '%s | JuncoSoft',
  },
  description: 'O Blog oficial da JuncoSoft.',
  keywords: ['JuncoSoft', 'blog', 'tecnologia', 'desenvolvimento'],
  authors: [{ name: 'JuncoSoft', url: baseUrl }],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: '/',
    siteName: 'JuncoSoft',
    title: 'JuncoSoft',
    description: 'O Blog oficial da JuncoSoft.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JuncoSoft',
    description: 'O Blog oficial da JuncoSoft.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  //* render
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <Suspense fallback={<LoadingViewTemplate />}>
          <ApolloWrapper>
            {children}
            <FloatingChat />
          </ApolloWrapper>
        </Suspense>
        <ToastContainer position="top-right" autoClose={4000} />
      </body>
    </html>
  );
}
