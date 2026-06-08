import { Migration } from '@mikro-orm/migrations';

export class Migration20260520021441 extends Migration {

  override up(): void | Promise<void> {
    this.addSql(`create table "oauthAccessToken" ("id" varchar(255) not null, "token" text not null, "client_id" varchar(255) not null, "session_id" varchar(255) null, "user_id" varchar(255) null, "reference_id" varchar(255) null, "refresh_id" varchar(255) null, "expires_at" timestamptz not null, "created_at" timestamptz not null, "scopes" jsonb not null, primary key ("id"));`);
    this.addSql(`alter table "oauthAccessToken" add constraint "oauthAccessToken_token_unique" unique ("token");`);

    this.addSql(`create table "oauthConsent" ("id" varchar(255) not null, "client_id" varchar(255) not null, "user_id" varchar(255) not null, "reference_id" varchar(255) null, "scopes" jsonb not null, "created_at" timestamptz not null, "updated_at" timestamptz not null, primary key ("id"));`);

    this.addSql(`create table "oauthRefreshToken" ("id" varchar(255) not null, "token" text not null, "client_id" varchar(255) not null, "session_id" varchar(255) null, "user_id" varchar(255) not null, "reference_id" varchar(255) null, "expires_at" timestamptz not null, "created_at" timestamptz not null, "revoked" timestamptz null, "auth_time" timestamptz null, "scopes" jsonb not null, primary key ("id"));`);

    this.addSql(`create table "oauthClient" ("id" varchar(255) not null, "client_id" varchar(255) not null, "client_secret" varchar(255) null, "disabled" boolean null, "skip_consent" boolean null, "enable_end_session" boolean null, "subject_type" varchar(255) null, "scopes" jsonb null, "user_id" varchar(255) null, "created_at" timestamptz null, "updated_at" timestamptz null, "name" varchar(255) null, "uri" varchar(255) null, "icon" varchar(255) null, "contacts" jsonb null, "tos" varchar(255) null, "policy" varchar(255) null, "software_id" varchar(255) null, "software_version" varchar(255) null, "software_statement" varchar(255) null, "redirect_uris" jsonb not null, "post_logout_redirect_uris" jsonb null, "token_endpoint_auth_method" varchar(255) null, "grant_types" jsonb null, "response_types" jsonb null, "public" boolean null, "type" varchar(255) null, "require_pkce" boolean null, "reference_id" varchar(255) null, "metadata" jsonb null, primary key ("id"));`);
    this.addSql(`alter table "oauthClient" add constraint "oauthClient_client_id_unique" unique ("client_id");`);

    this.addSql(`alter table "oauthClient" add constraint "oauthClient_user_id_foreign" foreign key ("user_id") references "user" ("id") on delete set null;`);

    this.addSql(`drop table if exists "oauth_access_token" cascade;`);
    this.addSql(`drop table if exists "oauth_client" cascade;`);
    this.addSql(`drop table if exists "oauth_consent" cascade;`);
    this.addSql(`drop table if exists "oauth_refresh_token" cascade;`);
  }

  override down(): void | Promise<void> {
    this.addSql(`create table "oauth_access_token" ("client_id" varchar(255) not null, "created_at" timestamptz(6) not null, "expires_at" timestamptz(6) not null, "id" varchar(255) not null, "reference_id" varchar(255) null, "refresh_id" varchar(255) null, "scopes" jsonb not null, "session_id" varchar(255) null, "token" text not null, "user_id" varchar(255) null, primary key ("id"));`);
    this.addSql(`alter table "oauth_access_token" add constraint "oauth_access_token_token_unique" unique ("token");`);

    this.addSql(`create table "oauth_client" ("client_id" varchar(255) not null, "client_secret" varchar(255) null, "contacts" jsonb null, "created_at" timestamptz(6) null, "disabled" boolean null, "enable_end_session" boolean null, "grant_types" jsonb null, "icon" varchar(255) null, "id" varchar(255) not null, "metadata" jsonb null, "name" varchar(255) null, "policy" varchar(255) null, "post_logout_redirect_uris" jsonb null, "public" boolean null, "redirect_uris" jsonb not null, "reference_id" varchar(255) null, "require_pkce" boolean null, "response_types" jsonb null, "scopes" jsonb null, "skip_consent" boolean null, "software_id" varchar(255) null, "software_statement" varchar(255) null, "software_version" varchar(255) null, "subject_type" varchar(255) null, "token_endpoint_auth_method" varchar(255) null, "tos" varchar(255) null, "type" varchar(255) null, "updated_at" timestamptz(6) null, "uri" varchar(255) null, "user_id" varchar(255) null, primary key ("id"));`);
    this.addSql(`alter table "oauth_client" add constraint "oauth_client_client_id_unique" unique ("client_id");`);

    this.addSql(`create table "oauth_consent" ("client_id" varchar(255) not null, "created_at" timestamptz(6) not null, "id" varchar(255) not null, "reference_id" varchar(255) null, "scopes" jsonb not null, "updated_at" timestamptz(6) not null, "user_id" varchar(255) null, primary key ("id"));`);

    this.addSql(`create table "oauth_refresh_token" ("auth_time" timestamptz(6) null, "client_id" varchar(255) not null, "created_at" timestamptz(6) not null, "expires_at" timestamptz(6) not null, "id" varchar(255) not null, "reference_id" varchar(255) null, "revoked" timestamptz(6) null, "scopes" jsonb not null, "session_id" varchar(255) null, "token" text not null, "user_id" varchar(255) not null, primary key ("id"));`);
    this.addSql(`alter table "oauth_refresh_token" add constraint "oauth_refresh_token_token_unique" unique ("token");`);

    this.addSql(`alter table "oauth_client" add constraint "oauth_client_user_id_foreign" foreign key ("user_id") references "user" ("id") on delete set null;`);

    this.addSql(`drop table if exists "oauthAccessToken" cascade;`);
    this.addSql(`drop table if exists "oauthConsent" cascade;`);
    this.addSql(`drop table if exists "oauthRefreshToken" cascade;`);
    this.addSql(`drop table if exists "oauthClient" cascade;`);
  }

}
