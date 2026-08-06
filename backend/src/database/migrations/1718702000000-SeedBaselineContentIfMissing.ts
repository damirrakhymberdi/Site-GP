import { MigrationInterface, QueryRunner } from 'typeorm';

export class SeedBaselineContentIfMissing1718702000000 implements MigrationInterface {
  name = 'SeedBaselineContentIfMissing1718702000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      INSERT INTO "content_items" ("type", "status", "title", "slug", "summary", "body", "locale", "category", "attributes", "seo", "publishedAt")
      VALUES
        ('banner', 'published', 'GP Group создает технологичную зеленую среду для городов и бизнеса', 'home-hero', 'Услуги, реализованные проекты, мобильные приложения, магазин и цифровой сервис в единой CMS-системе.', '', 'ru', 'Корпоративный портал премиального уровня', '{"projects_count":"120+","specialists_count":"65+","landscaping_area":"450 000 м²","button_text":"Наши проекты","button_link":"#проекты","stats":[{"value":"120+","label":"проектов"},{"value":"65+","label":"специалистов"},{"value":"450 000 м²","label":"озеленения"}]}'::jsonb, '{"title":"GP Group","description":"Корпоративный портал GP Group: услуги, проекты, магазин и приложения."}'::jsonb, now()),
        ('page', 'published', 'Надежная сервисная экосистема для объектов любого масштаба', 'about', 'История, миссия, ценности, команда, сертификаты, партнеры и подход к работе управляются через CMS.', '', 'ru', 'О компании', '{"mission":"","vision":"","history_text":"","values":["Комплексная ответственность за результат","Технологичные процессы и прозрачные сроки","Премиальная визуальная подача проектов","Масштабируемая сервисная инфраструктура"]}'::jsonb, '{}'::jsonb, now()),
        ('page', 'published', 'Услуги GP Group', 'services', 'Полный комплекс работ по озеленению, поливу и обслуживанию территорий — узнайте подробности по каждой услуге.', '', 'ru', 'Услуги', '{}'::jsonb, '{}'::jsonb, now()),
        ('page', 'published', 'Проекты компании', 'projects', 'Фильтры, характеристики, список работ, фото и видео приходят из CMS.', '', 'ru', 'Портфолио', '{}'::jsonb, '{}'::jsonb, now()),
        ('page', 'published', 'Фото, видео, drone и рабочий процесс', 'gallery', 'Реализованные объекты, техника и процесс работы наших специалистов.', '', 'ru', 'Галерея', '{}'::jsonb, '{}'::jsonb, now()),
        ('application', 'published', 'GP Service', 'gp-service', 'Приложение для клиентов: услуги, товары, оплата и история заказов.', 'GP Service помогает клиентам выбрать услугу, заказать товары, оплатить заказ и видеть историю обслуживания.', 'ru', 'Для клиентов', '{"features":["заказ услуг","заказ товаров","онлайн-оплата","история заказов"],"status":"active","order_index":1}'::jsonb, '{"title":"GP Service | Приложения GP","description":"Мобильное приложение GP Service для клиентов."}'::jsonb, now()),
        ('page', 'published', 'Товары для сада и участка', 'shop', 'Растения, техника и расходные материалы — категории, новинки и акции.', '', 'ru', 'Магазин', '{}'::jsonb, '{}'::jsonb, now()),
        ('page', 'published', 'Коммуникации компании и доверие клиентов', 'news', 'Новости и отзывы загружаются через публичный API.', '', 'ru', 'Новости и отзывы', '{}'::jsonb, '{}'::jsonb, now()),
        ('contact', 'published', 'Контакты', 'contacts', 'Контактные данные и форма заявки подключены к backend.', '', 'ru', 'Контакты', '{"phone":"+7 700 000 00 00","email":"info@gpservice.kz","address":"Казахстан","whatsapp":"+7 700 000 00 00"}'::jsonb, '{}'::jsonb, now())
      ON CONFLICT ("type", "slug") DO NOTHING
    `);

    await queryRunner.query(`
      INSERT INTO "content_items" ("type", "status", "title", "slug", "summary", "body", "locale", "attributes", "seo", "publishedAt")
      VALUES
        ('service', 'published', 'Озеленение', 'озеленение', 'Комплексное озеленение территорий, общественных пространств и частных объектов.', 'Комплексное озеленение территорий, общественных пространств и частных объектов.', 'ru', '{"order_index":1,"is_active":true}'::jsonb, '{}'::jsonb, now()),
        ('service', 'published', 'Автополив', 'автополив', 'Проектирование и монтаж автоматических систем полива с последующим обслуживанием.', 'Проектирование и монтаж автоматических систем полива с последующим обслуживанием.', 'ru', '{"order_index":2,"is_active":true}'::jsonb, '{}'::jsonb, now()),
        ('service', 'published', 'Газон', 'газон', 'Устройство рулонного и посевного газона, восстановление и сезонный уход.', 'Устройство рулонного и посевного газона, восстановление и сезонный уход.', 'ru', '{"order_index":3,"is_active":true}'::jsonb, '{}'::jsonb, now()),
        ('service', 'published', 'Ландшафтный дизайн', 'ландшафтный-дизайн', 'Авторские концепции, визуализации, рабочая документация и сопровождение реализации.', 'Авторские концепции, визуализации, рабочая документация и сопровождение реализации.', 'ru', '{"order_index":4,"is_active":true}'::jsonb, '{}'::jsonb, now())
      ON CONFLICT ("type", "slug") DO NOTHING
    `);
  }

  public async down(): Promise<void> {
    // Non-destructive by design: seeded content may have been edited by admins.
  }
}
