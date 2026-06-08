import { defineEntity, InferEntity, p } from '@mikro-orm/core';
import { v4 as uuidv4 } from 'uuid';

export const OAuthAccessTokenSchema = defineEntity({
  name: 'OAuthAccessToken',
  tableName: 'oauth_access_token',
  properties: {
    id: p
      .string()
      .primary()
      .onCreate(() => uuidv4()),
    token: p.string().type('text').unique(),
    clientId: p.string(),
    sessionId: p.string().nullable(),
    userId: p.string().nullable(),
    referenceId: p.string().nullable(),
    refreshId: p.string().nullable(),
    expiresAt: p.datetime(),
    createdAt: p.datetime(),
    scopes: p.json<string[]>(),
  },
});

export type IOAuthAccessToken = InferEntity<typeof OAuthAccessTokenSchema>;

export class OAuthAccessTokenEntity extends OAuthAccessTokenSchema.class {}
OAuthAccessTokenSchema.setClass(OAuthAccessTokenEntity);
