import { Seeder } from '@mikro-orm/seeder';
import type { EntityManager } from '@mikro-orm/postgresql';
import { createHash, randomBytes } from 'node:crypto';
import { v4 as uuidv4 } from 'uuid';
import { OAuthClientEntity, IOAuthClient } from '@desafiov3/auth';

function generateClientId(): string {
  return randomBytes(16).toString('hex');
}

function generateClientSecret(): string {
  return randomBytes(32).toString('hex');
}

// Better Auth stores client secrets as SHA-256 base64url (no padding)
function hashSecret(secret: string): string {
  return createHash('sha256').update(secret).digest('base64url');
}

const CLIENTS: Array<{
  name: string;
  fixedClientId?: string;
  redirectUris: string[];
  skipConsent: boolean;
  requirePKCE: boolean;
  grantTypes: string[];
  scopes?: string[];
  public: boolean;
  tokenEndpointAuthMethod: 'none' | 'client_secret_basic';
}> = [
  {
    name: 'Web App',
    redirectUris: [
      `${process.env.NEXT_PUBLIC_WEB_BASE_URL ?? 'http://localhost:3000'}/api/auth/callback`,
    ],
    skipConsent: true,
    requirePKCE: false,
    grantTypes: ['authorization_code', 'refresh_token'],
    public: true,
    tokenEndpointAuthMethod: 'none',
  },
  {
    name: 'Apollo MCP Server',
    redirectUris: [process.env.MCP_SERVER_URL ?? 'http://localhost:8000/mcp'],
    skipConsent: true,
    requirePKCE: true,
    grantTypes: ['authorization_code', 'client_credentials', 'refresh_token'],
    public: true,
    tokenEndpointAuthMethod: 'client_secret_basic',
  },
  {
    // Confidential client used by the gateway to call /oauth2/introspect for opaque token validation
    name: 'Gateway Resource Server',
    redirectUris: [],
    skipConsent: true,
    requirePKCE: true,
    grantTypes: ['client_credentials'],
    public: true,
    tokenEndpointAuthMethod: 'client_secret_basic',
  },
  {
    // No PKCE, consent required — use this to manually test the consent page
    name: 'Test Client',
    redirectUris: [
      `${process.env.NEXT_PUBLIC_WEB_BASE_URL ?? 'http://localhost:3000'}`,
    ],
    skipConsent: false,
    requirePKCE: false,
    grantTypes: ['authorization_code'],
    public: true,
    tokenEndpointAuthMethod: 'none',
  },
  {
    // Chat web app — PKCE required, consent required, fixed clientId so the frontend can reference it
    name: 'Chat App',
    fixedClientId: 'chat-app-client',
    redirectUris: [
      `${process.env.NEXT_PUBLIC_WEB_BASE_URL ?? 'http://localhost:3000'}/dashboard/chat`,
    ],
    skipConsent: false,
    requirePKCE: true,
    grantTypes: ['authorization_code'],
    scopes: ['read', 'write'],
    public: true,
    tokenEndpointAuthMethod: 'none',
  },
  {
    // MCP Inspector — PKCE required, redirect to inspector's local callback (default port 6274)
    name: 'MCP Inspector',
    redirectUris: [
      'http://localhost:6274/oauth/callback',
      'http://localhost:6274/oauth/callback/debug',
    ],
    skipConsent: false,
    requirePKCE: true,
    grantTypes: ['authorization_code'],
    scopes: ['read', 'write'],
    public: true,
    tokenEndpointAuthMethod: 'none',
  },
  {
    // Confidential client for LangChain server-side agent — uses client_credentials (M2M, no user interaction)
    name: 'LangChain AI Service',
    redirectUris: [],
    skipConsent: true,
    requirePKCE: false,
    grantTypes: ['client_credentials'],
    scopes: ['read', 'write'],
    public: false,
    tokenEndpointAuthMethod: 'client_secret_basic',
  },
];

type OAuthClientRepo = EntityManager;

export class OAuthClientSeeder extends Seeder {
  async run(em: OAuthClientRepo): Promise<void> {
    console.log('[OAuthClientSeeder]: Starting...');

    for (const def of CLIENTS) {
      const existing = await em.findOne<IOAuthClient>(
        OAuthClientEntity as any,
        { name: def.name } as any,
      );

      if (existing) {
        const patches: string[] = [];
        if (existing.requirePKCE !== def.requirePKCE) {
          existing.requirePKCE = def.requirePKCE;
          patches.push(`requirePKCE → ${def.requirePKCE}`);
        }
        if (existing.skipConsent !== def.skipConsent) {
          existing.skipConsent = def.skipConsent;
          patches.push(`skipConsent → ${def.skipConsent}`);
        }
        if (existing.tokenEndpointAuthMethod !== def.tokenEndpointAuthMethod) {
          existing.tokenEndpointAuthMethod = def.tokenEndpointAuthMethod;
          patches.push(
            `tokenEndpointAuthMethod → ${def.tokenEndpointAuthMethod}`,
          );
        }
        const existingUris = JSON.stringify(
          [...(existing.redirectUris ?? [])].sort(),
        );
        const defUris = JSON.stringify([...def.redirectUris].sort());
        if (existingUris !== defUris) {
          existing.redirectUris = def.redirectUris;
          patches.push(`redirectUris → [${def.redirectUris.join(', ')}]`);
        }
        if (patches.length) {
          await em.flush();
          console.log(`↺ Updated "${def.name}": ${patches.join(', ')}`);
        } else {
          console.log(
            `ℹ OAuth client "${def.name}" already exists (client_id: ${existing.clientId}). Skipping.`,
          );
        }
        continue;
      }

      const clientId = def.fixedClientId ?? generateClientId();
      const isConfidential = !def.public;
      const rawSecret = isConfidential ? generateClientSecret() : null;

      const record: Partial<IOAuthClient> = {
        id: uuidv4(),
        clientId,
        clientSecret: rawSecret ? hashSecret(rawSecret) : null,
        name: def.name,
        redirectUris: def.redirectUris,
        skipConsent: def.skipConsent,
        grantTypes: def.grantTypes as IOAuthClient['grantTypes'],
        responseTypes: ['code'] as IOAuthClient['responseTypes'],
        tokenEndpointAuthMethod: def.tokenEndpointAuthMethod,
        requirePKCE: def.requirePKCE,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const client = em.create<IOAuthClient>(
        OAuthClientEntity as any,
        record as any,
      );
      em.persist(client);
      await em.flush();

      console.log(`✔ OAuth client "${def.name}" created:`);
      console.log(`  client_id:     ${clientId}`);
      if (rawSecret) {
        console.log(`  client_secret: ${rawSecret}`);
      }
      console.log(`  redirect_uris: ${def.redirectUris.join(', ')}`);

      if (def.name === 'Test Client') {
        const baseUrl = process.env.BASE_URL ?? 'http://localhost:3333';
        const redirectUri = encodeURIComponent(def.redirectUris[0]);
        console.log(
          `\n  Test URL (paste in browser to trigger the consent flow):`,
        );
        console.log(
          `  ${baseUrl}/api/auth/oauth2/authorize` +
            `?client_id=${clientId}` +
            `&redirect_uri=${redirectUri}` +
            `&response_type=code` +
            `&scope=openid+profile+email`,
        );
      }
    }

    console.log('[OAuthClientSeeder]: Done.');
  }
}
