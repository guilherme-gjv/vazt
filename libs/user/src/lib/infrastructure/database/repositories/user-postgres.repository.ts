import {
  EntityRepository,
  InjectEntityManager,
  Loaded,
  SqlEntityManager,
} from '@desafiov3/database';
import { IUserRepository } from '../../../domain/repositories/user.repository';
import { UserEntity } from '../../../domain/entities/user.entity';

export class UserPostgresRepository
  extends EntityRepository<UserEntity>
  implements IUserRepository
{
  constructor(@InjectEntityManager('pg') entityManager: SqlEntityManager) {
    super(entityManager, UserEntity);
  }
  findByEmail(email: string): Promise<Loaded<UserEntity>> {
    return this.findOneOrFail({ email });
  }
}
