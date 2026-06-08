import { defineEntity, p } from '@mikro-orm/core';
import { UserEntity } from '@desafiov3/user';
import { v4 as uuidv4 } from 'uuid';

export const SessionSchema = defineEntity({
  name: 'Session',
  tableName: 'session',
  properties: {
    id: p
      .string()
      .primary()
      .onCreate(() => uuidv4()),
    token: p.string().type('text').unique(),
    expiresAt: p.datetime(),
    ipAddress: p.string().nullable(),
    userAgent: p.string().type('text').nullable(),
    createdAt: p.datetime().onCreate(() => new Date()),
    updatedAt: p.datetime().onUpdate(() => new Date()),
    user: () => p.manyToOne(UserEntity),
  },
});

export class SessionEntity extends SessionSchema.class {}
SessionSchema.setClass(SessionEntity);
