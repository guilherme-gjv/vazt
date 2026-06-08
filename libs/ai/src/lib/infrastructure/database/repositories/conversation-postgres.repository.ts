import {
  EntityRepository,
  InjectEntityManager,
  SqlEntityManager,
} from '@desafiov3/database';
import { type IConversationRepository } from '../../../domain/repositories/conversation.repository';
import { ConversationEntity } from '../../../domain/entities/conversation.entity';

export class ConversationPostgresRepository
  extends EntityRepository<ConversationEntity>
  implements IConversationRepository
{
  constructor(@InjectEntityManager('pg') entityManager: SqlEntityManager) {
    super(entityManager, ConversationEntity);
  }

  findAllByUserId(userId: string): Promise<ConversationEntity[]> {
    return this.find({ userId }, { orderBy: { createdAt: 'DESC' } });
  }
}
