import { EntityRepository } from '@mikro-orm/core';

export * from './lib/database.module';
export * from '@mikro-orm/core';
export {
  InjectEntityManager,
  InjectMikroORM,
  InjectRepository,
  getEntityManagerToken,
  getRepositoryToken,
  getMikroORMToken,
} from '@mikro-orm/nestjs';
export {
  PostgreSqlDriver,
  SqlEntityManager,
  EntityManager as PostgreSqlEntityManager,
} from '@mikro-orm/postgresql';
export type IEntityRepository<T extends object> = InstanceType<
  typeof EntityRepository<T>
>;
