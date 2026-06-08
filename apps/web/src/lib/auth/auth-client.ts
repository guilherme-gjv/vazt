import { nextCookies } from 'better-auth/next-js';
import { createAuthClient } from 'better-auth/react';
import { oauthProviderClient } from '@better-auth/oauth-provider/client';

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
  plugins: [nextCookies(), oauthProviderClient()],
}) as ReturnType<typeof createAuthClient>;

export const { useSession, signIn, signOut } = authClient;
