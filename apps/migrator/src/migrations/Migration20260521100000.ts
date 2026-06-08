import { Migration } from '@mikro-orm/migrations';

// Kysely's CamelCasePlugin converts property names letter-by-letter:
//   requirePKCE → require_p_k_c_e
// MikroORM's naming strategy treats PKCE as one word:
//   requirePKCE → require_pkce
// Better Auth reads client.requirePKCE and gets undefined (the key is requirePkce
// after CamelCase conversion of require_pkce), so it defaults to requirePKCE: true.
// Renaming to require_p_k_c_e makes Kysely round-trip correctly.
export class Migration20260521100000 extends Migration {
  override async up(): Promise<void> {
    this.addSql(
      `ALTER TABLE "oauth_client" RENAME COLUMN "require_pkce" TO "require_p_k_c_e";`,
    );
  }

  override async down(): Promise<void> {
    this.addSql(
      `ALTER TABLE "oauth_client" RENAME COLUMN "require_p_k_c_e" TO "require_pkce";`,
    );
  }
}
