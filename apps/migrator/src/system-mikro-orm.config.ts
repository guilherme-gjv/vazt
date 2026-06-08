import 'reflect-metadata';

import { Migrator } from '@mikro-orm/migrations';
import { SeedManager } from '@mikro-orm/seeder';
import { bootstrap } from './app';
import {
  defineConfig,
  getMikroORMToken,
  MikroORM,
  PostgreSqlDriver,
} from '@desafiov3/database';

export default async () => {
  const app = await bootstrap();
  const orm: MikroORM = app.get(getMikroORMToken('pg'));
  const baseConfig = orm.config.getAll();
  await orm.close();
  await app.close();

  const entities = baseConfig.entities;

  return defineConfig({
    contextName: 'default',
    clientUrl: process.env.POSTGRES_URL!,
    driver: PostgreSqlDriver,
    schema: 'public',
    extensions: [Migrator, SeedManager],
    entities: entities,
    discovery: {
      checkDuplicateFieldNames: false,
      checkDuplicateTableNames: false,
    },
    async dynamicImportProvider(id: string) {
      return import(/* webpackIgnore: true */ id).then((m) =>
        m.default ? m.default : m,
      );
    },
    migrations: {
      path: 'apps/migrator/dist/migrations',
      pathTs: 'apps/migrator/src/migrations',
      emit: 'ts',
    },
    seeder: {
      path: 'apps/migrator/dist/seeders',
      pathTs: 'apps/migrator/src/seeders',
      defaultSeeder: 'DatabaseSeeder',
    },
  });
};
