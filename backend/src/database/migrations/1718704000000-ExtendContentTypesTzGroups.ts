import { MigrationInterface, QueryRunner } from 'typeorm';

export class ExtendContentTypesTzGroups1718704000000 implements MigrationInterface {
  name = 'ExtendContentTypesTzGroups1718704000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TYPE "content_type_enum" ADD VALUE IF NOT EXISTS 'timeline_item'`);
    await queryRunner.query(`ALTER TYPE "content_type_enum" ADD VALUE IF NOT EXISTS 'faq'`);
    await queryRunner.query(`ALTER TYPE "content_type_enum" ADD VALUE IF NOT EXISTS 'document'`);
    await queryRunner.query(`ALTER TYPE "content_type_enum" ADD VALUE IF NOT EXISTS 'partner'`);
    await queryRunner.query(`ALTER TYPE "content_type_enum" ADD VALUE IF NOT EXISTS 'city'`);
  }

  public async down(): Promise<void> {
    // PostgreSQL does not support removing enum values without recreating the type.
    // Keep this migration non-destructive to preserve existing content.
  }
}
