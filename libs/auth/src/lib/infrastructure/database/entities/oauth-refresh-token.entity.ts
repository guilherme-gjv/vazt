import { defineEntity, InferEntity, p } from '@mikro-orm/core';
import { v4 as uuidv4 } from 'uuid';

export const OAuthRefreshTokenSchema = defineEntity({
  name: 'OAuthRefreshToken',
  tableName: 'oauth_refresh_token',
  properties: {
    id: p
      .string()
      .primary()
      .onCreate(() => uuidv4()),
    token: p.string().type('text'),
    clientId: p.string(),
    sessionId: p.string().nullable(),
    userId: p.string(),
    referenceId: p.string().nullable(),
    expiresAt: p.datetime(),
    createdAt: p.datetime(),
    revoked: p.datetime().nullable(),
    authTime: p.datetime().nullable(),
    scopes: p.json<string[]>(),
  },
});

export type IOAuthRefreshToken = InferEntity<typeof OAuthRefreshTokenSchema>;

export class OAuthRefreshTokenEntity extends OAuthRefreshTokenSchema.class {}
OAuthRefreshTokenSchema.setClass(OAuthRefreshTokenEntity);
