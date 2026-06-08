import { Migration } from '@mikro-orm/migrations';

export class Migration20260521130000 extends Migration {
  override async up(): Promise<void> {
    this.addSql(`ALTER TABLE "session" ALTER COLUMN "user_agent" TYPE text;`);
  }

  override async down(): Promise<void> {
    this.addSql(`ALTER TABLE "session" ALTER COLUMN "user_agent" TYPE varchar(255);`);
  }
}
