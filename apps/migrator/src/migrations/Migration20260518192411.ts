import { Migration } from '@mikro-orm/migrations';

export class Migration20260518192411 extends Migration {

  override up(): void | Promise<void> {
    this.addSql(`create table if not exists "conversation" ("id" varchar(255) not null, "user_id" varchar(255) not null, "messages" jsonb not null default '[]', "created_at" timestamptz not null, "updated_at" timestamptz not null, primary key ("id"));`);
  }

  override down(): void | Promise<void> {
    this.addSql(`drop table if exists "conversation" cascade;`);
  }

}
