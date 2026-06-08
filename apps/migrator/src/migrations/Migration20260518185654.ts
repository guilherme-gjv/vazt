import { Migration } from '@mikro-orm/migrations';

export class Migration20260518185654 extends Migration {

  override up(): void | Promise<void> {
    this.addSql(`create table "conversation" ("id" varchar(255) not null, "user_id" varchar(255) not null, "messages" jsonb not null default '[]', "created_at" timestamptz not null, "updated_at" timestamptz not null, primary key ("id"));`);
  }

  override down(): void | Promise<void> {
    this.addSql(`drop table if exists "conversation" cascade;`);
  }

}
