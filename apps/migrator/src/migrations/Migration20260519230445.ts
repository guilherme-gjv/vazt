import { Migration } from '@mikro-orm/migrations';

export class Migration20260519230445 extends Migration {

  override up(): void | Promise<void> {
    this.addSql(`alter table "oauth_access_token" drop constraint "oauth_access_token_client_id_fkey";`);
    this.addSql(`alter table "oauth_access_token" drop constraint "oauth_access_token_refresh_id_fkey";`);
    this.addSql(`alter table "oauth_access_token" drop constraint "oauth_access_token_session_id_fkey";`);
    this.addSql(`alter table "oauth_access_token" drop constraint "oauth_access_token_user_id_fkey";`);

    this.addSql(`alter table "oauth_consent" drop constraint "oauth_consent_client_id_fkey";`);
    this.addSql(`alter table "oauth_consent" drop constraint "oauth_consent_user_id_fkey";`);

    this.addSql(`alter table "oauth_refresh_token" drop constraint "oauth_refresh_token_client_id_fkey";`);
    this.addSql(`alter table "oauth_refresh_token" drop constraint "oauth_refresh_token_session_id_fkey";`);
    this.addSql(`alter table "oauth_refresh_token" drop constraint "oauth_refresh_token_user_id_fkey";`);

    this.addSql(`alter table "oauth_client" drop constraint "oauth_client_user_id_fkey";`);

    this.addSql(`alter table "jwks" alter column "id" drop default;`);
    this.addSql(`alter table "jwks" alter column "id" type varchar(255) using ("id"::varchar(255));`);

    this.addSql(`drop index "oauth_access_token_client_id_idx";`);
    this.addSql(`drop index "oauth_access_token_refresh_id_idx";`);
    this.addSql(`drop index "oauth_access_token_session_id_idx";`);
    this.addSql(`drop index "oauth_access_token_user_id_idx";`);
    this.addSql(`alter table "oauth_access_token" alter column "client_id" type varchar(255) using ("client_id"::varchar(255));`);
    this.addSql(`alter table "oauth_access_token" alter column "id" type varchar(255) using ("id"::varchar(255));`);
    this.addSql(`alter table "oauth_access_token" alter column "reference_id" type varchar(255) using ("reference_id"::varchar(255));`);
    this.addSql(`alter table "oauth_access_token" alter column "refresh_id" type varchar(255) using ("refresh_id"::varchar(255));`);
    this.addSql(`alter table "oauth_access_token" alter column "session_id" type varchar(255) using ("session_id"::varchar(255));`);
    this.addSql(`alter table "oauth_access_token" alter column "user_id" type varchar(255) using ("user_id"::varchar(255));`);
    this.addSql(`alter table "oauth_access_token" drop constraint "oauth_access_token_token_key";`);
    this.addSql(`alter table "oauth_access_token" add constraint "oauth_access_token_token_unique" unique ("token");`);

    this.addSql(`drop index "oauth_consent_client_id_idx";`);
    this.addSql(`drop index "oauth_consent_user_id_idx";`);
    this.addSql(`alter table "oauth_consent" alter column "client_id" type varchar(255) using ("client_id"::varchar(255));`);
    this.addSql(`alter table "oauth_consent" alter column "id" type varchar(255) using ("id"::varchar(255));`);
    this.addSql(`alter table "oauth_consent" alter column "reference_id" type varchar(255) using ("reference_id"::varchar(255));`);
    this.addSql(`alter table "oauth_consent" alter column "user_id" type varchar(255) using ("user_id"::varchar(255));`);

    this.addSql(`drop index "oauth_refresh_token_client_id_idx";`);
    this.addSql(`drop index "oauth_refresh_token_session_id_idx";`);
    this.addSql(`drop index "oauth_refresh_token_user_id_idx";`);
    this.addSql(`alter table "oauth_refresh_token" alter column "client_id" type varchar(255) using ("client_id"::varchar(255));`);
    this.addSql(`alter table "oauth_refresh_token" alter column "id" type varchar(255) using ("id"::varchar(255));`);
    this.addSql(`alter table "oauth_refresh_token" alter column "reference_id" type varchar(255) using ("reference_id"::varchar(255));`);
    this.addSql(`alter table "oauth_refresh_token" alter column "session_id" type varchar(255) using ("session_id"::varchar(255));`);
    this.addSql(`alter table "oauth_refresh_token" alter column "user_id" type varchar(255) using ("user_id"::varchar(255));`);
    this.addSql(`alter table "oauth_refresh_token" drop constraint "oauth_refresh_token_token_key";`);
    this.addSql(`alter table "oauth_refresh_token" add constraint "oauth_refresh_token_token_unique" unique ("token");`);

    this.addSql(`drop index "oauth_client_user_id_idx";`);
    this.addSql(`alter table "oauth_client" alter column "client_id" type varchar(255) using ("client_id"::varchar(255));`);
    this.addSql(`alter table "oauth_client" alter column "client_secret" type varchar(255) using ("client_secret"::varchar(255));`);
    this.addSql(`alter table "oauth_client" alter column "icon" type varchar(255) using ("icon"::varchar(255));`);
    this.addSql(`alter table "oauth_client" alter column "id" type varchar(255) using ("id"::varchar(255));`);
    this.addSql(`alter table "oauth_client" alter column "name" type varchar(255) using ("name"::varchar(255));`);
    this.addSql(`alter table "oauth_client" alter column "policy" type varchar(255) using ("policy"::varchar(255));`);
    this.addSql(`alter table "oauth_client" alter column "reference_id" type varchar(255) using ("reference_id"::varchar(255));`);
    this.addSql(`alter table "oauth_client" alter column "software_id" type varchar(255) using ("software_id"::varchar(255));`);
    this.addSql(`alter table "oauth_client" alter column "software_statement" type varchar(255) using ("software_statement"::varchar(255));`);
    this.addSql(`alter table "oauth_client" alter column "software_version" type varchar(255) using ("software_version"::varchar(255));`);
    this.addSql(`alter table "oauth_client" alter column "subject_type" type varchar(255) using ("subject_type"::varchar(255));`);
    this.addSql(`alter table "oauth_client" alter column "token_endpoint_auth_method" type varchar(255) using ("token_endpoint_auth_method"::varchar(255));`);
    this.addSql(`alter table "oauth_client" alter column "tos" type varchar(255) using ("tos"::varchar(255));`);
    this.addSql(`alter table "oauth_client" alter column "type" type varchar(255) using ("type"::varchar(255));`);
    this.addSql(`alter table "oauth_client" alter column "uri" type varchar(255) using ("uri"::varchar(255));`);
    this.addSql(`alter table "oauth_client" alter column "user_id" type varchar(255) using ("user_id"::varchar(255));`);
    this.addSql(`alter table "oauth_client" add constraint "oauth_client_user_id_foreign" foreign key ("user_id") references "user" ("id") on delete set null;`);
    this.addSql(`alter table "oauth_client" drop constraint "oauth_client_client_id_key";`);
    this.addSql(`alter table "oauth_client" add constraint "oauth_client_client_id_unique" unique ("client_id");`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table "oauth_client" drop constraint "oauth_client_user_id_foreign";`);

    this.addSql(`alter table "jwks" alter column "id" type text using ("id"::text);`);
    this.addSql(`alter table "jwks" alter column "id" set default gen_random_uuid();`);

    this.addSql(`alter table "oauth_access_token" alter column "id" type text using ("id"::text);`);
    this.addSql(`alter table "oauth_access_token" alter column "client_id" type text using ("client_id"::text);`);
    this.addSql(`alter table "oauth_access_token" alter column "session_id" type text using ("session_id"::text);`);
    this.addSql(`alter table "oauth_access_token" alter column "user_id" type text using ("user_id"::text);`);
    this.addSql(`alter table "oauth_access_token" alter column "reference_id" type text using ("reference_id"::text);`);
    this.addSql(`alter table "oauth_access_token" alter column "refresh_id" type text using ("refresh_id"::text);`);
    this.addSql(`alter table "oauth_access_token" add constraint "oauth_access_token_client_id_fkey" foreign key ("client_id") references "oauth_client" ("client_id") on delete cascade;`);
    this.addSql(`alter table "oauth_access_token" add constraint "oauth_access_token_refresh_id_fkey" foreign key ("refresh_id") references "oauth_refresh_token" ("id") on delete cascade;`);
    this.addSql(`alter table "oauth_access_token" add constraint "oauth_access_token_session_id_fkey" foreign key ("session_id") references "session" ("id") on delete set null;`);
    this.addSql(`alter table "oauth_access_token" add constraint "oauth_access_token_user_id_fkey" foreign key ("user_id") references "user" ("id") on delete cascade;`);
    this.addSql(`create index "oauth_access_token_client_id_idx" on "oauth_access_token" ("client_id");`);
    this.addSql(`create index "oauth_access_token_refresh_id_idx" on "oauth_access_token" ("refresh_id");`);
    this.addSql(`create index "oauth_access_token_session_id_idx" on "oauth_access_token" ("session_id");`);
    this.addSql(`create index "oauth_access_token_user_id_idx" on "oauth_access_token" ("user_id");`);
    this.addSql(`alter table "oauth_access_token" drop constraint "oauth_access_token_token_unique";`);
    this.addSql(`alter table "oauth_access_token" add constraint "oauth_access_token_token_key" unique ("token");`);

    this.addSql(`alter table "oauth_client" alter column "id" type text using ("id"::text);`);
    this.addSql(`alter table "oauth_client" alter column "client_id" type text using ("client_id"::text);`);
    this.addSql(`alter table "oauth_client" alter column "client_secret" type text using ("client_secret"::text);`);
    this.addSql(`alter table "oauth_client" alter column "subject_type" type text using ("subject_type"::text);`);
    this.addSql(`alter table "oauth_client" alter column "user_id" type text using ("user_id"::text);`);
    this.addSql(`alter table "oauth_client" alter column "name" type text using ("name"::text);`);
    this.addSql(`alter table "oauth_client" alter column "uri" type text using ("uri"::text);`);
    this.addSql(`alter table "oauth_client" alter column "icon" type text using ("icon"::text);`);
    this.addSql(`alter table "oauth_client" alter column "tos" type text using ("tos"::text);`);
    this.addSql(`alter table "oauth_client" alter column "policy" type text using ("policy"::text);`);
    this.addSql(`alter table "oauth_client" alter column "software_id" type text using ("software_id"::text);`);
    this.addSql(`alter table "oauth_client" alter column "software_version" type text using ("software_version"::text);`);
    this.addSql(`alter table "oauth_client" alter column "software_statement" type text using ("software_statement"::text);`);
    this.addSql(`alter table "oauth_client" alter column "token_endpoint_auth_method" type text using ("token_endpoint_auth_method"::text);`);
    this.addSql(`alter table "oauth_client" alter column "type" type text using ("type"::text);`);
    this.addSql(`alter table "oauth_client" alter column "reference_id" type text using ("reference_id"::text);`);
    this.addSql(`alter table "oauth_client" add constraint "oauth_client_user_id_fkey" foreign key ("user_id") references "user" ("id") on delete cascade;`);
    this.addSql(`create index "oauth_client_user_id_idx" on "oauth_client" ("user_id");`);
    this.addSql(`alter table "oauth_client" drop constraint "oauth_client_client_id_unique";`);
    this.addSql(`alter table "oauth_client" add constraint "oauth_client_client_id_key" unique ("client_id");`);

    this.addSql(`alter table "oauth_consent" alter column "id" type text using ("id"::text);`);
    this.addSql(`alter table "oauth_consent" alter column "client_id" type text using ("client_id"::text);`);
    this.addSql(`alter table "oauth_consent" alter column "user_id" type text using ("user_id"::text);`);
    this.addSql(`alter table "oauth_consent" alter column "reference_id" type text using ("reference_id"::text);`);
    this.addSql(`alter table "oauth_consent" add constraint "oauth_consent_client_id_fkey" foreign key ("client_id") references "oauth_client" ("client_id") on delete cascade;`);
    this.addSql(`alter table "oauth_consent" add constraint "oauth_consent_user_id_fkey" foreign key ("user_id") references "user" ("id") on delete cascade;`);
    this.addSql(`create index "oauth_consent_client_id_idx" on "oauth_consent" ("client_id");`);
    this.addSql(`create index "oauth_consent_user_id_idx" on "oauth_consent" ("user_id");`);

    this.addSql(`alter table "oauth_refresh_token" alter column "id" type text using ("id"::text);`);
    this.addSql(`alter table "oauth_refresh_token" alter column "client_id" type text using ("client_id"::text);`);
    this.addSql(`alter table "oauth_refresh_token" alter column "session_id" type text using ("session_id"::text);`);
    this.addSql(`alter table "oauth_refresh_token" alter column "user_id" type text using ("user_id"::text);`);
    this.addSql(`alter table "oauth_refresh_token" alter column "reference_id" type text using ("reference_id"::text);`);
    this.addSql(`alter table "oauth_refresh_token" add constraint "oauth_refresh_token_client_id_fkey" foreign key ("client_id") references "oauth_client" ("client_id") on delete cascade;`);
    this.addSql(`alter table "oauth_refresh_token" add constraint "oauth_refresh_token_session_id_fkey" foreign key ("session_id") references "session" ("id") on delete set null;`);
    this.addSql(`alter table "oauth_refresh_token" add constraint "oauth_refresh_token_user_id_fkey" foreign key ("user_id") references "user" ("id") on delete cascade;`);
    this.addSql(`create index "oauth_refresh_token_client_id_idx" on "oauth_refresh_token" ("client_id");`);
    this.addSql(`create index "oauth_refresh_token_session_id_idx" on "oauth_refresh_token" ("session_id");`);
    this.addSql(`create index "oauth_refresh_token_user_id_idx" on "oauth_refresh_token" ("user_id");`);
    this.addSql(`alter table "oauth_refresh_token" drop constraint "oauth_refresh_token_token_unique";`);
    this.addSql(`alter table "oauth_refresh_token" add constraint "oauth_refresh_token_token_key" unique ("token");`);
  }

}
