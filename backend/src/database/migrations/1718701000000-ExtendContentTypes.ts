import { MigrationInterface, QueryRunner } from 'typeorm';

export class ExtendContentTypes1718701000000 implements MigrationInterface {
  name = 'ExtendContentTypes1718701000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TYPE "content_type_enum" ADD VALUE IF NOT EXISTS 'application'`);
    await queryRunner.query(`ALTER TYPE "content_type_enum" ADD VALUE IF NOT EXISTS 'product_category'`);
  }

  public async down(): Promise<void> {
    // PostgreSQL does not support removing enum values without recreating the type.
    // Keep this migration non-destructive to preserve existing content.
  }
}
