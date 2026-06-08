import { Migration } from '@mikro-orm/migrations';

export class Migration20260519000000 extends Migration {
  override async up(): Promise<void> {
    // Drop WordPress-specific session columns
    this.addSql(`
      ALTER TABLE "session"
        DROP COLUMN IF EXISTS "wordpress_auth_token",
        DROP COLUMN IF EXISTS "wordpress_refresh_token",
        DROP COLUMN IF EXISTS "wordpress_expires_at";
    `);

    // jwks table — required by the jwt plugin used by oauthProvider
    this.addSql(`
      CREATE TABLE IF NOT EXISTS "jwks" (
        "id"         text NOT NULL PRIMARY KEY,
        "public_key" text NOT NULL,
        "private_key" text NOT NULL,
        "created_at" timestamptz NOT NULL,
        "expires_at" timestamptz
      );
    `);

    // OAuth 2.1 client (application) registry
    this.addSql(`
      CREATE TABLE IF NOT EXISTS "oauth_client" (
        "id"                          text NOT NULL PRIMARY KEY,
        "client_id"                   text NOT NULL UNIQUE,
        "client_secret"               text,
        "disabled"                    boolean,
        "skip_consent"                boolean,
        "enable_end_session"          boolean,
        "subject_type"                text,
        "scopes"                      jsonb,
        "user_id"                     text REFERENCES "user" ("id") ON DELETE CASCADE,
        "created_at"                  timestamptz,
        "updated_at"                  timestamptz,
        "name"                        text,
        "uri"                         text,
        "icon"                        text,
        "contacts"                    jsonb,
        "tos"                         text,
        "policy"                      text,
        "software_id"                 text,
        "software_version"            text,
        "software_statement"          text,
        "redirect_uris"               jsonb NOT NULL,
        "post_logout_redirect_uris"   jsonb,
        "token_endpoint_auth_method"  text,
        "grant_types"                 jsonb,
        "response_types"              jsonb,
        "public"                      boolean,
        "type"                        text,
        "require_pkce"                boolean,
        "reference_id"                text,
        "metadata"                    jsonb
      );
    `);

    this.addSql(`CREATE INDEX IF NOT EXISTS "oauth_client_user_id_idx" ON "oauth_client" ("user_id");`);

    // OAuth 2.1 refresh tokens
    this.addSql(`
      CREATE TABLE IF NOT EXISTS "oauth_refresh_token" (
        "id"           text NOT NULL PRIMARY KEY,
        "token"        text NOT NULL UNIQUE,
        "client_id"    text NOT NULL REFERENCES "oauth_client" ("client_id") ON DELETE CASCADE,
        "session_id"   text REFERENCES "session" ("id") ON DELETE SET NULL,
        "user_id"      text NOT NULL REFERENCES "user" ("id") ON DELETE CASCADE,
        "reference_id" text,
        "expires_at"   timestamptz NOT NULL,
        "created_at"   timestamptz NOT NULL,
        "revoked"      timestamptz,
        "auth_time"    timestamptz,
        "scopes"       jsonb NOT NULL
      );
    `);

    this.addSql(`CREATE INDEX IF NOT EXISTS "oauth_refresh_token_client_id_idx" ON "oauth_refresh_token" ("client_id");`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "oauth_refresh_token_session_id_idx" ON "oauth_refresh_token" ("session_id");`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "oauth_refresh_token_user_id_idx" ON "oauth_refresh_token" ("user_id");`);

    // OAuth 2.1 access tokens
    this.addSql(`
      CREATE TABLE IF NOT EXISTS "oauth_access_token" (
        "id"           text NOT NULL PRIMARY KEY,
        "token"        text NOT NULL UNIQUE,
        "client_id"    text NOT NULL REFERENCES "oauth_client" ("client_id") ON DELETE CASCADE,
        "session_id"   text REFERENCES "session" ("id") ON DELETE SET NULL,
        "user_id"      text REFERENCES "user" ("id") ON DELETE CASCADE,
        "reference_id" text,
        "refresh_id"   text REFERENCES "oauth_refresh_token" ("id") ON DELETE CASCADE,
        "expires_at"   timestamptz NOT NULL,
        "created_at"   timestamptz NOT NULL,
        "scopes"       jsonb NOT NULL
      );
    `);

    this.addSql(`CREATE INDEX IF NOT EXISTS "oauth_access_token_client_id_idx" ON "oauth_access_token" ("client_id");`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "oauth_access_token_session_id_idx" ON "oauth_access_token" ("session_id");`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "oauth_access_token_user_id_idx" ON "oauth_access_token" ("user_id");`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "oauth_access_token_refresh_id_idx" ON "oauth_access_token" ("refresh_id");`);

    // OAuth 2.1 user consent records
    this.addSql(`
      CREATE TABLE IF NOT EXISTS "oauth_consent" (
        "id"           text NOT NULL PRIMARY KEY,
        "client_id"    text NOT NULL REFERENCES "oauth_client" ("client_id") ON DELETE CASCADE,
        "user_id"      text REFERENCES "user" ("id") ON DELETE CASCADE,
        "reference_id" text,
        "scopes"       jsonb NOT NULL,
        "created_at"   timestamptz NOT NULL,
        "updated_at"   timestamptz NOT NULL
      );
    `);

    this.addSql(`CREATE INDEX IF NOT EXISTS "oauth_consent_client_id_idx" ON "oauth_consent" ("client_id");`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "oauth_consent_user_id_idx" ON "oauth_consent" ("user_id");`);
  }

  override async down(): Promise<void> {
    this.addSql(`DROP TABLE IF EXISTS "oauth_consent" CASCADE;`);
    this.addSql(`DROP TABLE IF EXISTS "oauth_access_token" CASCADE;`);
    this.addSql(`DROP TABLE IF EXISTS "oauth_refresh_token" CASCADE;`);
    this.addSql(`DROP TABLE IF EXISTS "oauth_client" CASCADE;`);
    this.addSql(`DROP TABLE IF EXISTS "jwks" CASCADE;`);

    // Restore WordPress session columns
    this.addSql(`
      ALTER TABLE "session"
        ADD COLUMN IF NOT EXISTS "wordpress_auth_token"    text UNIQUE,
        ADD COLUMN IF NOT EXISTS "wordpress_refresh_token" text UNIQUE,
        ADD COLUMN IF NOT EXISTS "wordpress_expires_at"    timestamptz;
    `);
  }
}
