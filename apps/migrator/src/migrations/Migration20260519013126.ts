import { Migration } from '@mikro-orm/migrations';

export class Migration20260519013126 extends Migration {

  override up(): void | Promise<void> {
    this.addSql(`alter table "session" drop constraint if exists "session_wordpress_auth_token_unique";`);
    this.addSql(`alter table "session" drop constraint if exists "session_wordpress_refresh_token_unique";`);
    this.addSql(`alter table "session" drop column if exists "wordpress_auth_token", drop column if exists "wordpress_expires_at", drop column if exists "wordpress_refresh_token";`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table "session" add "wordpress_auth_token" text null, add "wordpress_expires_at" timestamptz(6) null, add "wordpress_refresh_token" text null;`);
    this.addSql(`alter table "session" add constraint "session_wordpress_auth_token_unique" unique ("wordpress_auth_token");`);
    this.addSql(`alter table "session" add constraint "session_wordpress_refresh_token_unique" unique ("wordpress_refresh_token");`);
  }

}
