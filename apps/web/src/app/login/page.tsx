import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { betterFetch } from '@better-fetch/fetch';
import { LoginTemplate } from '@/components/templates/LoginTemplate';

export const metadata = {
  title: 'Login | Blog JuncoSoft',
  description: 'Insira suas credenciais para acessar.',
};

export const dynamic = 'force-dynamic';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const headersList = await headers();
  const { data: session } = await betterFetch<{ user: Record<string, unknown> } | null>(
    '/api/auth/get-session',
    {
      baseURL: process.env.NEXT_PUBLIC_WEB_BASE_URL ?? 'http://localhost:3000',
      headers: { cookie: headersList.get('cookie') ?? '' },
    },
  );

  if (session?.user) {
    const params = await searchParams;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { callbackURL, sig, ba_iat, exp, ...oauthParams } = params;

    if (callbackURL) {
      redirect(callbackURL);
    }

    if (oauthParams.client_id) {
      const qs = new URLSearchParams(
        Object.fromEntries(
          Object.entries(oauthParams).filter(
            (entry): entry is [string, string] => entry[1] !== undefined,
          ),
        ),
      ).toString();
      // Use relative URL so the request goes through the Next.js proxy, which
      // rewrites /api/auth/ to the gateway server-side and forwards the session
      // cookie. A direct redirect to the gateway URL would fail because the
      // browser's session cookie is scoped to blog.juncosoft.com, not the gateway.
      redirect(`/api/auth/oauth2/authorize?${qs}`);
    }

    redirect('/dashboard/posts/my-posts');
  }

  return <LoginTemplate />;
}
