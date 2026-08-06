# Карта проекта GP Group

Документ описывает текущую структуру проекта: страницы сайта, API backend-а, таблицы базы данных и связи между ними.

## 1. Общая архитектура

```text
React + Vite + Tailwind сайт
        |
        | /api/content
        v
NestJS CMS API
        |
        | TypeORM
        v
PostgreSQL

NestJS Media API
        |
        | S3 SDK
        v
S3 / MinIO Storage
```

Текущий frontend пока сделан как одностраничный сайт с секциями. Backend уже заложен как CMS API, через который в будущем сайт будет получать проекты, услуги, новости, медиа, SEO и контакты.

## 2. Frontend

Основные файлы:

- `src/App.tsx` - визуальная структура сайта.
- `src/data/siteContent.ts` - временный источник данных до подключения API.
- `src/index.css` - Tailwind и базовые стили.
- `index.html` - HTML-точка входа и SEO metadata.

## 3. Страницы и секции сайта

| Раздел | URL / anchor | Статус | Описание |
|---|---|---|---|
| Главная | `/` | Реализовано | Hero, динамический фон, CTA, счетчики |
| О компании | `/#о-компании` | Реализовано | История, миссия, ценности, подход |
| Услуги | `/#услуги` | Реализовано | Карточки услуг |
| Проекты | `/#проекты` | Реализовано | Карточки проектов, фильтры, характеристики |
| До / После | секция на `/` | Реализовано | Блок сравнения объектов |
| Галерея | секция на `/` | Реализовано | Фото, видео, drone, процесс, техника, питомник |
| Приложения | `/#приложения` | Реализовано | GP Service для клиентов и GP Master для мастеров |
| Магазин | `/#магазин` | Реализовано | Популярные товары, категории, новинки, акции |
| Новости и отзывы | `/#новости` | Реализовано | Новости компании и отзывы |
| CMS Preview | `/#admin` | Реализовано | Макет административной панели |
| Контакты | `/#contacts` | Реализовано | Контакты, карта, форма заявки |
| Страница услуги | `/services/:slug` | Запланировано | Отдельная страница услуги из CMS |
| Страница проекта | `/projects/:slug` | Запланировано | Отдельная страница проекта из CMS |
| Страница новости | `/news/:slug` | Запланировано | Отдельная страница новости из CMS |
| Админ-панель | `/admin` | Запланировано | Реальные формы управления контентом |

## 4. Backend

Backend находится в папке `backend/`.

Основные файлы:

- `backend/src/main.ts` - запуск NestJS, CORS, validation, Swagger.
- `backend/src/app.module.ts` - подключение Config, PostgreSQL, CMS и Media модулей.
- `backend/src/health.controller.ts` - проверка состояния API.
- `backend/src/cms/*` - CMS-модель, DTO, сервисы и контроллеры.
- `backend/src/media/*` - загрузка файлов в S3/MinIO и таблица медиа.

## 5. API

Все endpoints имеют префикс `/api`.

| Метод | Endpoint | Контроллер | Назначение |
|---|---|---|---|
| GET | `/api/health` | `HealthController` | Проверка backend-а |
| GET | `/api/docs` | `SwaggerModule` | Swagger-документация |
| GET | `/api/content` | `PublicContentController` | Публичный опубликованный контент |
| GET | `/api/content?type=project&locale=ru` | `PublicContentController` | Фильтр контента по типу и языку |
| GET | `/api/content/:id` | `PublicContentController` | Один content item |
| POST | `/api/cms/content` | `CmsController` | Создать CMS item |
| GET | `/api/cms/content` | `CmsController` | Список CMS items |
| GET | `/api/cms/content/:id` | `CmsController` | Просмотр CMS item |
| PATCH | `/api/cms/content/:id` | `CmsController` | Редактирование CMS item |
| DELETE | `/api/cms/content/:id` | `CmsController` | Удаление CMS item |
| GET | `/api/media` | `MediaController` | Список медиафайлов |
| POST | `/api/media/upload` | `MediaController` | Загрузка файла в S3/MinIO |

## 6. Типы CMS-контента

Таблица `content_items` хранит разные типы контента через поле `type`.

| Type | Что хранит |
|---|---|
| `banner` | Главный баннер, видеофон, промо-блоки |
| `page` | Текстовые страницы и разделы |
| `service` | Услуги |
| `project` | Проекты и портфолио |
| `gallery` | Фото, видео, drone, техника, процесс, питомник |
| `product` | Товары магазина |
| `news` | Новости, акции, технологии, выставки |
| `testimonial` | Отзывы клиентов и компаний |
| `vacancy` | Вакансии |
| `contact` | Телефоны, email, WhatsApp, соцсети, адреса |
| `seo` | SEO-настройки страниц |

Статусы публикации:

- `draft` - черновик.
- `published` - опубликовано.
- `archived` - архив.

## 7. Таблицы базы данных

### `content_items`

Главная универсальная таблица CMS-контента.

| Поле | Тип | Назначение |
|---|---|---|
| `id` | `uuid` | Первичный ключ |
| `type` | `enum` | Тип контента |
| `status` | `enum` | Черновик, опубликовано, архив |
| `title` | `varchar` | Название |
| `slug` | `varchar` | URL-идентификатор |
| `summary` | `text` | Краткое описание |
| `body` | `text` | Основной текст |
| `locale` | `varchar` | Язык, по умолчанию `ru` |
| `city` | `varchar` | Город проекта |
| `year` | `varchar` | Год проекта |
| `area` | `varchar` | Площадь проекта |
| `category` | `varchar` | Категория |
| `coverMediaId` | `varchar` | Главное фото / видео |
| `gallery` | `jsonb` | Галерея медиа |
| `videoUrls` | `jsonb` | Ссылки на видео |
| `workItems` | `jsonb` | Список выполненных работ |
| `attributes` | `jsonb` | Дополнительные характеристики |
| `seo` | `jsonb` | SEO title, description, keywords |
| `publishedAt` | `timestamp` | Дата публикации |
| `createdAt` | `timestamp` | Дата создания |
| `updatedAt` | `timestamp` | Дата обновления |

Индекс:

```text
UNIQUE(type, slug)
```

### `media_files`

Таблица метаданных файлов, загруженных в S3/MinIO.

| Поле | Тип | Назначение |
|---|---|---|
| `id` | `uuid` | Первичный ключ |
| `originalName` | `varchar` | Исходное имя файла |
| `mimeType` | `varchar` | Тип файла |
| `size` | `integer` | Размер файла |
| `storageKey` | `varchar` | Ключ файла в S3/MinIO |
| `url` | `varchar` | Публичная ссылка |
| `alt` | `varchar` | Альтернативный текст |
| `folder` | `varchar` | Папка хранения |
| `createdAt` | `timestamp` | Дата загрузки |

## 8. Связи между таблицами

На текущем этапе связи сделаны логически, без строгих foreign key.

```text
content_items.coverMediaId
        |
        v
media_files.id
```

```text
content_items.gallery[]
        |
        v
media_files.id / media URL
```

```text
media_files.storageKey
        |
        v
S3 / MinIO object
```

Для production-версии рекомендуется добавить:

- физический foreign key для `coverMediaId`;
- отдельную таблицу `content_media` для галерей;
- таблицу `users` для администраторов;
- таблицу `roles` или enum ролей;
- таблицу `applications` для заявок с сайта;
- таблицу `orders` при развитии магазина и GP Service.

## 9. Инфраструктура

Файл `docker-compose.yml` поднимает:

- PostgreSQL на `localhost:5432`;
- MinIO S3 API на `http://localhost:9000`;
- MinIO Console на `http://localhost:9001`.

Настройки backend-а находятся в:

```text
backend/.env.example
```

## 10. Что нужно сделать дальше

1. Подключить frontend к `/api/content`.
2. Сделать реальные страницы `/services/:slug`, `/projects/:slug`, `/news/:slug`.
3. Добавить авторизацию администратора.
4. Реализовать полноценную админ-панель `/admin`.
5. Добавить загрузку и выбор медиа в админке.
6. Добавить форму заявок в backend.
7. Заменить `synchronize: true` на миграции TypeORM.
8. Настроить production S3, домен, SSL и SEO sitemap.
