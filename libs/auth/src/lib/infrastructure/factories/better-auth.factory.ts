import { FactoryProvider } from '@nestjs/common';
import { betterAuth } from 'better-auth';
import { BETTER_AUTH_DATABASE_ADAPTER_TOKEN } from './better-auth-database.factory';
import { ConfigService } from '@nestjs/config';
import { bearer, jwt, openAPI } from 'better-auth/plugins';
import { oauthProvider } from '@better-auth/oauth-provider';

export const BETTER_AUTH_INSTANCE_TOKEN = 'BETTER_AUTH_INSTANCE';

export const BetterAuthFactory = {
  provide: BETTER_AUTH_INSTANCE_TOKEN,
  useFactory: async (
    databaseAdapter: Parameters<typeof betterAuth>[0]['database'],
  ) => {
    return betterAuth({
      trustedOrigins: [
        process.env.NEXT_PUBLIC_WEB_BASE_URL!,
        process.env.BASE_URL!,
        ...(process.env.CORS_EXTRA_ORIGINS?.split(',')
          .map((o) => o.trim())
          .filter(Boolean) ?? []),
      ],
      baseURL: process.env.BASE_URL,
      database: databaseAdapter,
      emailAndPassword: {
        enabled: true,
        autoSignIn: false,
      },
      secret: process.env.BETTER_AUTH_SECRET,
      advanced: {
        useSecureCookies: process.env.NODE_ENV === 'production',
        database: {
          generateId: false,
        },
      },
      databaseHooks: {},
      plugins: [
        openAPI(),
        bearer(),
        jwt(),
        oauthProvider({
          loginPage: `${process.env.NEXT_PUBLIC_WEB_BASE_URL}/login`,
          consentPage: `${process.env.NEXT_PUBLIC_WEB_BASE_URL}/oauth/consent`,
          validAudiences: [
            process.env.BASE_URL,
            process.env.NEXT_PUBLIC_WEB_BASE_URL,
            process.env.MCP_SERVER_URL ?? undefined,
          ].filter(Boolean) as string[],
          scopes: ['read', 'write'],
          allowDynamicClientRegistration: true,
          allowUnauthenticatedClientRegistration: true,
          accessTokenExpiresIn: 604800, // 7 days
        }),
      ],
    });
  },
  inject: [BETTER_AUTH_DATABASE_ADAPTER_TOKEN, ConfigService],
} satisfies FactoryProvider;

export type BetterAuthInstance = Awaited<
  ReturnType<typeof BetterAuthFactory.useFactory>
>;
