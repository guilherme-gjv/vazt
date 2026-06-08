import { Migration } from '@mikro-orm/migrations';

export class Migration20260521120000 extends Migration {
  override async up(): Promise<void> {
    this.addSql(`ALTER TABLE "verification" ALTER COLUMN "identifier" TYPE text;`);
  }

  override async down(): Promise<void> {
    this.addSql(`ALTER TABLE "verification" ALTER COLUMN "identifier" TYPE varchar(255);`);
  }
}
