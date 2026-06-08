import { Migration } from '@mikro-orm/migrations';

export class Migration20260525203136 extends Migration {
  override up(): void | Promise<void> {
    this.addSql(`
      DO $$ BEGIN
        IF EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name = 'oauth_client' AND column_name = 'require_p_k_c_e'
        ) THEN
          ALTER TABLE "oauth_client" RENAME COLUMN "require_p_k_c_e" TO "require_pkce";
        END IF;
      END $$;
    `);
  }

  override down(): void | Promise<void> {
    this.addSql(`
      DO $$ BEGIN
        IF EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name = 'oauth_client' AND column_name = 'require_pkce'
        ) THEN
          ALTER TABLE "oauth_client" RENAME COLUMN "require_pkce" TO "require_p_k_c_e";
        END IF;
      END $$;
    `);
  }
}
