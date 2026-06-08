import { defineEntity, InferEntity, p } from '@mikro-orm/core';
import { UserEntity } from '@desafiov3/user';
import { v4 as uuidv4 } from 'uuid';

export const OAuthClientSchema = defineEntity({
  name: 'OAuthClient',
  tableName: 'oauth_client',
  properties: {
    id: p
      .string()
      .primary()
      .onCreate(() => uuidv4()),
    clientId: p.string().unique(),
    clientSecret: p.string().nullable(),
    disabled: p.boolean().nullable(),
    skipConsent: p.boolean().nullable(),
    enableEndSession: p.boolean().nullable(),
    subjectType: p.string().nullable(),
    scopes: p.json<string[]>().nullable(),
    user: () => p.manyToOne(UserEntity).nullable(),
    createdAt: p.datetime().nullable(),
    updatedAt: p.datetime().nullable(),
    name: p.string().nullable(),
    uri: p.string().nullable(),
    icon: p.string().nullable(),
    contacts: p.json<string[]>().nullable(),
    tos: p.string().nullable(),
    policy: p.string().nullable(),
    softwareId: p.string().nullable(),
    softwareVersion: p.string().nullable(),
    softwareStatement: p.string().type('text').nullable(),
    redirectUris: p.json<string[]>(),
    postLogoutRedirectUris: p.json<string[]>().nullable(),
    tokenEndpointAuthMethod: p.string().nullable(),
    grantTypes: p.json<string[]>().nullable(),
    responseTypes: p.json<string[]>().nullable(),
    public: p.boolean().nullable(),
    type: p.string().nullable(),
    requirePKCE: p.boolean().nullable(),
    referenceId: p.string().nullable(),
    metadata: p.json<Record<string, unknown>>().nullable(),
  },
});

export type IOAuthClient = InferEntity<typeof OAuthClientSchema>;

export class OAuthClientEntity extends OAuthClientSchema.class {}
OAuthClientSchema.setClass(OAuthClientEntity);
