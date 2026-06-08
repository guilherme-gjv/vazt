import { kyselyAdapter } from '@better-auth/kysely-adapter';
import { getEntityManagerToken } from '@mikro-orm/nestjs';
import { Kysely, MikroKyselyPlugin } from '@mikro-orm/sql';
import type { FactoryProvider } from '@nestjs/common';
import { CamelCasePlugin } from 'kysely';
import type { EntityManager } from '@mikro-orm/postgresql';

export const BETTER_AUTH_DATABASE_ADAPTER_TOKEN =
  'BETTER_AUTH_DATABASE_ADAPTER';

export const BetterAuthDatabaseAdapterFactory = {
  provide: BETTER_AUTH_DATABASE_ADAPTER_TOKEN,
  useFactory: async (entityManager: EntityManager) => {
    const dialect = entityManager.getConnection().createKyselyDialect({});
    const pluggedKysely = new Kysely({
      dialect: dialect,
      log: process.env.DB_LOGS === 'enabled' ? ['error', 'query'] : ['error'],
      plugins: [
        new CamelCasePlugin(),
        new MikroKyselyPlugin(entityManager, {
          columnNamingStrategy: 'column',
          tableNamingStrategy: 'table',
          convertValues: true,
          processOnCreateHooks: true,
          processOnUpdateHooks: true,
        }),
      ],
    });
    return kyselyAdapter(pluggedKysely, {
      type: 'postgres',
      transaction: true,
    });
  },
  inject: [getEntityManagerToken('pg')],
} satisfies FactoryProvider;
