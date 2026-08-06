import { MigrationInterface, QueryRunner } from 'typeorm';

export class SeedApplicationsSection1718703000000 implements MigrationInterface {
  name = 'SeedApplicationsSection1718703000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      INSERT INTO "content_items" ("type", "status", "title", "slug", "summary", "body", "locale", "category", "attributes", "seo", "publishedAt")
      VALUES
        ('page', 'published', 'Мобильные продукты GP', 'applications', 'GP Service для клиентов и GP Master для мастеров управляются как отдельные записи CMS.', '', 'ru', 'Приложения', '{"features":["отдельное описание","отдельные преимущества","отдельные скриншоты","отдельные ссылки на скачивание"]}'::jsonb, '{}'::jsonb, now()),
        ('application', 'published', 'GP Master', 'gp-master', 'Приложение для мастеров: заявки, маршруты, чек-листы и отчеты.', 'GP Master помогает мастерам получать задачи, видеть детали объекта, фиксировать выполнение работ и отправлять отчетность.', 'ru', 'Для мастеров', '{"features":["список заявок","маршруты","чек-листы работ","отчеты по объектам"],"status":"active","order_index":2,"app_store_link":"","google_play_link":"","web_link":""}'::jsonb, '{"title":"GP Master | Приложения GP","description":"Мобильное приложение GP Master для мастеров и исполнителей."}'::jsonb, now())
      ON CONFLICT ("type", "slug") DO NOTHING
    `);

    await queryRunner.query(`
      UPDATE "content_items"
      SET
        "title" = 'GP Service',
        "summary" = 'Приложение для клиентов: услуги, товары, оплата и история заказов.',
        "body" = 'GP Service помогает клиентам выбрать услугу, заказать товары, оплатить заказ и видеть историю обслуживания.',
        "category" = 'Для клиентов',
        "attributes" = "attributes" || '{"features":["заказ услуг","заказ товаров","онлайн-оплата","история заказов"],"status":"active","order_index":1,"app_store_link":"","google_play_link":"","web_link":""}'::jsonb,
        "seo" = "seo" || '{"title":"GP Service | Приложения GP","description":"Мобильное приложение GP Service для клиентов."}'::jsonb
      WHERE "type" = 'application'
        AND "slug" = 'gp-service'
        AND "title" LIKE 'Мобильное приложение%'
    `);

    await queryRunner.query(`
      UPDATE "content_items"
      SET
        "summary" = 'Услуги, реализованные проекты, мобильные приложения, магазин и цифровой сервис в единой CMS-системе.',
        "seo" = "seo" || '{"title":"GP Group","description":"Корпоративный портал GP Group: услуги, проекты, магазин и приложения."}'::jsonb
      WHERE "type" = 'banner'
        AND "slug" = 'home-hero'
        AND "summary" LIKE 'Услуги, реализованные проекты, мобильное приложение%'
    `);
  }

  public async down(): Promise<void> {
    // Non-destructive by design: seeded application content may have been edited by admins.
  }
}
