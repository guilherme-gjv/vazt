import { fs } from '@mikro-orm/core/fs-utils';
import {
  MikroORM,
  PostgreSqlDriver,
  PostgreSqlEntityManager,
  Options,
} from '@desafiov3/database';

import getMigrate from './system-mikro-orm.config';

const originalResolveGlob = fs.resolveGlob.bind(fs);

fs.resolveGlob = (input: any, cwd?: string) => {
  return originalResolveGlob(input, cwd ?? process.cwd());
};

const originalGlob = fs.glob.bind(fs);

fs.glob = (input: any, cwd?: string) => {
  return originalGlob(input, cwd ?? process.cwd());
};

type PgOptions = Options<
  PostgreSqlDriver,
  PostgreSqlEntityManager<PostgreSqlDriver>
>;

export async function migrateSystem() {
  const config = (await getMigrate()) as PgOptions;

  const orm = await MikroORM.init<
    PostgreSqlDriver,
    PostgreSqlEntityManager<PostgreSqlDriver>
  >({
    ...config,

    debug: true,

    migrations: {
      ...config.migrations,
      emit: 'js',
    },

    async dynamicImportProvider(id: string) {
      const mod = await import(/* webpackIgnore: true */ id);

      return mod.default ?? mod;
    },
  });

  const migrator = orm.migrator;

  await migrator.up();

  await orm.close(true);
}

export async function migrate() {
  await migrateSystem();
}

export async function setup() {
  await migrateSystem();
}
