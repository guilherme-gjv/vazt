import { Migration } from '@mikro-orm/migrations';

export class Migration20260519020000 extends Migration {
  override async up(): Promise<void> {
    // Better Auth's jwt() plugin inserts jwks rows without providing an id —
    // it relies on a database-level default. Add gen_random_uuid() so PostgreSQL
    // fills the id automatically on insert.
    this.addSql(`
      ALTER TABLE "jwks"
        ALTER COLUMN "id" SET DEFAULT gen_random_uuid();
    `);
  }

  override async down(): Promise<void> {
    this.addSql(`
      ALTER TABLE "jwks"
        ALTER COLUMN "id" DROP DEFAULT;
    `);
  }
}
