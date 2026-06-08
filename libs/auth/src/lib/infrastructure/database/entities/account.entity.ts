import { defineEntity, InferEntity, p } from '@mikro-orm/core';
import { UserEntity } from '@desafiov3/user';
import { v4 as uuidv4 } from 'uuid';

export const AccountSchema = defineEntity({
  name: 'Account',
  tableName: 'account',
  properties: {
    id: p
      .string()
      .primary()
      .onCreate(() => uuidv4()),
    accountId: p.string(),
    providerId: p.string(),
    accessToken: p.string().type('text').nullable(),
    refreshToken: p.string().type('text').nullable(),
    accessTokenExpiresAt: p.datetime().nullable(),
    refreshTokenExpiresAt: p.datetime().nullable(),
    scope: p.string().type('text').nullable(),
    idToken: p.string().type('text').nullable(),
    password: p.string().nullable(),
    user: () => p.manyToOne(UserEntity),
    createdAt: p.datetime().onCreate(() => new Date()),
    updatedAt: p.datetime().onUpdate(() => new Date()),
  },
});

export type IAccount = InferEntity<typeof AccountSchema>;

export class AccountEntity extends AccountSchema.class {}
AccountSchema.setClass(AccountEntity);
