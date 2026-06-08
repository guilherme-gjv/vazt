import { TSMigrationGenerator } from '@mikro-orm/migrations';

import type {
  AbstractSqlConnection,
  AbstractSqlDriver,
  AbstractSqlPlatform,
  MigrationsOptions,
  NamingStrategy,
} from '@mikro-orm/postgresql';

/**
 * Custom migration generator for MikroORM.
 *
 * Purpose:
 * - Keep generated migration files consistent
 * - Normalize imports/runtime behavior
 * - Optionally strip schema prefixes from system tables
 *
 * This version is simplified for NON multi-tenant systems.
 */
export class CustomMigrationGeneratorBase extends TSMigrationGenerator {
  private systemEntityTableNames: Set<string> = new Set();

  constructor(
    driver: AbstractSqlDriver<AbstractSqlConnection, AbstractSqlPlatform>,
    namingStrategy: NamingStrategy,
    options: MigrationsOptions,
    SYSTEM_ENTITIES: any[],
  ) {
    super(driver, namingStrategy, options);

    for (const entity of SYSTEM_ENTITIES) {
      const metadata = entity?.meta;

      if (metadata?.tableName) {
        this.systemEntityTableNames.add(metadata.tableName);
      }
    }
  }

  override generateMigrationFile(
    className: string,
    diff: {
      up: string[];
      down: string[];
    },
  ): string {
    let generated = super.generateMigrationFile(className, diff);

    /**
     * Remove schema prefixes from system entities
     *
     * Example:
     * public.user -> user
     */
    generated = this.removeSystemSchemaPrefixes(generated);

    return generated;
  }

  /**
   * Removes schema prefixes for configured system entities.
   *
   * Example:
   * "public"."user" -> "user"
   */
  private removeSystemSchemaPrefixes(generated: string): string {
    for (const tableName of this.systemEntityTableNames) {
      const quotedPattern = new RegExp(`"public"\\."${tableName}"`, 'g');

      generated = generated.replace(quotedPattern, `"${tableName}"`);

      const unquotedPattern = new RegExp(`public\\.${tableName}`, 'g');

      generated = generated.replace(unquotedPattern, tableName);
    }

    return generated;
  }

  override createStatement(sql: string, padLeft: number): string {
    return super.createStatement(sql, padLeft);
  }
}

/**
 * Factory helper
 */
export function CustomMigrationGenerator(SYSTEM_ENTITIES: any) {
  return class extends CustomMigrationGeneratorBase {
    constructor(
      driver: AbstractSqlDriver<AbstractSqlConnection, AbstractSqlPlatform>,
      namingStrategy: NamingStrategy,
      options: MigrationsOptions,
    ) {
      super(driver, namingStrategy, options, Object.values(SYSTEM_ENTITIES));
    }
  } as any;
}
