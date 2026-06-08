import { Migration } from '@mikro-orm/migrations';

// WordPress OAuth tokens are JWTs that can exceed 255 characters.
// Widen account token fields and session token to text to avoid truncation errors.
export class Migration20260521110000 extends Migration {
  override async up(): Promise<void> {
    this.addSql(`ALTER TABLE "account" ALTER COLUMN "access_token" TYPE text;`);
    this.addSql(`ALTER TABLE "account" ALTER COLUMN "refresh_token" TYPE text;`);
    this.addSql(`ALTER TABLE "account" ALTER COLUMN "id_token" TYPE text;`);
    this.addSql(`ALTER TABLE "account" ALTER COLUMN "scope" TYPE text;`);
    this.addSql(`ALTER TABLE "session" ALTER COLUMN "token" TYPE text;`);
    this.addSql(`ALTER TABLE "verification" ALTER COLUMN "value" TYPE text;`);
  }

  override async down(): Promise<void> {
    this.addSql(`ALTER TABLE "account" ALTER COLUMN "access_token" TYPE varchar(255);`);
    this.addSql(`ALTER TABLE "account" ALTER COLUMN "refresh_token" TYPE varchar(255);`);
    this.addSql(`ALTER TABLE "account" ALTER COLUMN "id_token" TYPE varchar(255);`);
    this.addSql(`ALTER TABLE "account" ALTER COLUMN "scope" TYPE varchar(255);`);
    this.addSql(`ALTER TABLE "session" ALTER COLUMN "token" TYPE varchar(255);`);
    this.addSql(`ALTER TABLE "verification" ALTER COLUMN "value" TYPE varchar(255);`);
  }
}
