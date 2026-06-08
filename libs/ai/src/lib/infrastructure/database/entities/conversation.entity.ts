import { defineEntity, p } from '@mikro-orm/core';
import { ConversationEntity } from '../../../domain/entities/conversation.entity';
import { ConversationPostgresRepository } from '../repositories/conversation-postgres.repository';

export const ConversationSchema = defineEntity({
  name: 'ConversationEntity',
  tableName: 'conversation',
  class: ConversationEntity,
  repository: () => ConversationPostgresRepository,
  properties: {
    id: p.string().primary(),
    userId: p.string(),
    messages: p.json().default([]),
    createdAt: p.datetime().onCreate(() => new Date()),
    updatedAt: p.datetime().onUpdate(() => new Date()),
  },
});
