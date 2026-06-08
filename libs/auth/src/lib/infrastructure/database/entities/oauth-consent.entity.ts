import { defineEntity, InferEntity, p } from '@mikro-orm/core';
import { v4 as uuidv4 } from 'uuid';

export const OAuthConsentSchema = defineEntity({
  name: 'OAuthConsent',
  tableName: 'oauth_consent',
  properties: {
    id: p
      .string()
      .primary()
      .onCreate(() => uuidv4()),
    clientId: p.string(),
    userId: p.string(),
    referenceId: p.string().nullable(),
    scopes: p.json<string[]>(),
    createdAt: p.datetime(),
    updatedAt: p.datetime(),
  },
});

export type IOAuthConsent = InferEntity<typeof OAuthConsentSchema>;

export class OAuthConsentEntity extends OAuthConsentSchema.class {}
OAuthConsentSchema.setClass(OAuthConsentEntity);
