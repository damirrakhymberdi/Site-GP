import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialCmsSchema1718700000000 implements MigrationInterface {
  name = 'InitialCmsSchema1718700000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);
    await queryRunner.query(`CREATE TYPE "user_role_enum" AS ENUM ('admin')`);
    await queryRunner.query(`CREATE TYPE "content_type_enum" AS ENUM ('banner', 'page', 'service', 'project', 'gallery', 'application', 'product_category', 'product', 'news', 'testimonial', 'vacancy', 'contact', 'seo')`);
    await queryRunner.query(`CREATE TYPE "content_status_enum" AS ENUM ('draft', 'published', 'archived')`);
    await queryRunner.query(`CREATE TYPE "content_media_type_enum" AS ENUM ('image', 'video', 'document')`);
    await queryRunner.query(`CREATE TYPE "application_status_enum" AS ENUM ('new', 'in_progress', 'done', 'rejected')`);

    await queryRunner.query(`
      CREATE TABLE "users" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "email" character varying NOT NULL,
        "passwordHash" character varying NOT NULL,
        "role" "user_role_enum" NOT NULL DEFAULT 'admin',
        "isActive" boolean NOT NULL DEFAULT true,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_users_email" UNIQUE ("email"),
        CONSTRAINT "PK_users_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "media_files" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "originalName" character varying NOT NULL,
        "mimeType" character varying NOT NULL,
        "size" integer NOT NULL,
        "storageKey" character varying NOT NULL,
        "url" character varying NOT NULL,
        "alt" character varying,
        "folder" character varying,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_media_files_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "content_items" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "type" "content_type_enum" NOT NULL,
        "status" "content_status_enum" NOT NULL DEFAULT 'draft',
        "title" character varying NOT NULL,
        "slug" character varying NOT NULL,
        "summary" text,
        "body" text,
        "locale" character varying NOT NULL DEFAULT 'ru',
        "city" character varying,
        "year" character varying,
        "area" character varying,
        "category" character varying,
        "coverMediaId" uuid,
        "gallery" jsonb NOT NULL DEFAULT '[]',
        "videoUrls" jsonb NOT NULL DEFAULT '[]',
        "workItems" jsonb NOT NULL DEFAULT '[]',
        "attributes" jsonb NOT NULL DEFAULT '{}',
        "seo" jsonb NOT NULL DEFAULT '{}',
        "publishedAt" TIMESTAMP WITH TIME ZONE,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_content_items_type_slug" UNIQUE ("type", "slug"),
        CONSTRAINT "PK_content_items_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_content_items_cover_media" FOREIGN KEY ("coverMediaId") REFERENCES "media_files"("id") ON DELETE SET NULL
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "content_media" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "contentItemId" uuid NOT NULL,
        "mediaFileId" uuid NOT NULL,
        "sortOrder" integer NOT NULL DEFAULT 0,
        "type" "content_media_type_enum" NOT NULL DEFAULT 'image',
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_content_media_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_content_media_content" FOREIGN KEY ("contentItemId") REFERENCES "content_items"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_content_media_media" FOREIGN KEY ("mediaFileId") REFERENCES "media_files"("id") ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "applications" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "name" character varying NOT NULL,
        "phone" character varying NOT NULL,
        "email" character varying,
        "message" text,
        "serviceType" character varying,
        "city" character varying,
        "status" "application_status_enum" NOT NULL DEFAULT 'new',
        "source" character varying NOT NULL DEFAULT 'website',
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_applications_id" PRIMARY KEY ("id")
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "applications"`);
    await queryRunner.query(`DROP TABLE "content_media"`);
    await queryRunner.query(`DROP TABLE "content_items"`);
    await queryRunner.query(`DROP TABLE "media_files"`);
    await queryRunner.query(`DROP TABLE "users"`);
    await queryRunner.query(`DROP TYPE "application_status_enum"`);
    await queryRunner.query(`DROP TYPE "content_media_type_enum"`);
    await queryRunner.query(`DROP TYPE "content_status_enum"`);
    await queryRunner.query(`DROP TYPE "content_type_enum"`);
    await queryRunner.query(`DROP TYPE "user_role_enum"`);
  }
}
