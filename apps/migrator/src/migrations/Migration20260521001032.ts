import { Migration } from '@mikro-orm/migrations';

export class Migration20260521001032 extends Migration {

  override up(): void | Promise<void> {
    this.addSql(`alter table "oauth_client" alter column "software_statement" type text using ("software_statement"::text);`);

    this.addSql(`alter table "verification" alter column "value" type text using ("value"::text);`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table "oauth_client" alter column "software_statement" type varchar(255) using ("software_statement"::varchar(255));`);

    this.addSql(`alter table "verification" alter column "value" type varchar(255) using ("value"::varchar(255));`);
  }

}
