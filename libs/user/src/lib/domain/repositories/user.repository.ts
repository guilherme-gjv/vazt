import { IEntityRepository, Loaded } from '@desafiov3/database';
import { UserEntity } from '../entities/user.entity';

export interface IUserRepository extends IEntityRepository<UserEntity> {
  findByEmail(email: string): Promise<Loaded<UserEntity>>;
}
