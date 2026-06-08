import { Migration } from '@mikro-orm/migrations';

export class Migration20260520202143 extends Migration {

  override up(): void | Promise<void> {
    this.addSql(`alter table "verification" alter column "value" type varchar(255) using ("value"::varchar(255));`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table "verification" alter column "value" type text using ("value"::text);`);
  }

}
