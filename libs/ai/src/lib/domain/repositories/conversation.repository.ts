import { IEntityRepository } from '@desafiov3/database';
import { ConversationEntity } from '../entities/conversation.entity';

export const CONVERSATION_REPOSITORY_TOKEN = Symbol('IConversationRepository');

export interface IConversationRepository
  extends IEntityRepository<ConversationEntity> {
  findAllByUserId(userId: string): Promise<ConversationEntity[]>;
}
