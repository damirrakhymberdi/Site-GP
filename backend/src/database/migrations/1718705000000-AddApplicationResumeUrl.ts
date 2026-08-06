import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddApplicationResumeUrl1718705000000 implements MigrationInterface {
  name = 'AddApplicationResumeUrl1718705000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "applications" ADD COLUMN IF NOT EXISTS "resumeUrl" character varying`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "applications" DROP COLUMN IF EXISTS "resumeUrl"`);
  }
}
