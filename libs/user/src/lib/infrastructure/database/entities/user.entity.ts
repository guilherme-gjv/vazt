import { defineEntity, p } from '@desafiov3/database';
import { UserEntity } from '../../../domain/entities/user.entity';
import { UserPostgresRepository } from '../repositories/user-postgres.repository';

export const UserSchema = defineEntity({
  name: 'UserEntity',
  tableName: 'user',
  class: UserEntity,
  repository: () => UserPostgresRepository,
  properties: {
    id: p.string().primary(),
    name: p.string(),
    email: p.string().unique(),
    emailVerified: p.boolean().default(false),
    image: p.string().nullable(),
    createdAt: p.datetime().onCreate(() => new Date()),
    updatedAt: p.datetime().onUpdate(() => new Date()),
  },
});
