import { defineEntity, InferEntity, p } from '@mikro-orm/core';
import { v4 as uuidv4 } from 'uuid';

export const JwksSchema = defineEntity({
  name: 'Jwks',
  tableName: 'jwks',
  properties: {
    id: p
      .string()
      .primary()
      .onCreate(() => uuidv4()),
    publicKey: p.string().type('text'),
    privateKey: p.string().type('text'),
    createdAt: p.datetime(),
    expiresAt: p.datetime().nullable(),
  },
});

export type IJwks = InferEntity<typeof JwksSchema>;

export class JwksEntity extends JwksSchema.class {}
JwksSchema.setClass(JwksEntity);
