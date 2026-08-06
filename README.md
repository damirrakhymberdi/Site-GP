# GP Group Corporate Portal

Premium corporate website with API-backed CMS, admin panel, PostgreSQL, S3/MinIO media storage and mobile applications section.

## Stack

- Frontend: React + Vite + Tailwind CSS.
- Backend/CMS API: NestJS.
- Database: PostgreSQL.
- Media storage: S3-compatible storage, configured for MinIO locally.
- API docs: Swagger at `/api/docs`.
- Auth: JWT admin login.

## Run Frontend

```bash
npm.cmd install
npm.cmd run dev
```

## Run Backend

```bash
cd backend
copy .env.example .env
npm.cmd install
npm.cmd run migration:run
npm.cmd run dev
```

Backend starts on `http://localhost:4000`.

## Run Local Infrastructure

```bash
docker compose up -d
```

Services:

- PostgreSQL: `localhost:5432`.
- MinIO S3 API: `http://localhost:9000`.
- MinIO Console: `http://localhost:9001`.

Create the `gp-group-media` bucket in MinIO before uploading files.

## Admin Access

Admin panel is intentionally hidden from the public website.

- Login: `http://localhost:5173/admin/login`
- Panel: `http://localhost:5173/admin`

Default admin is created from backend `.env` on API startup:

```env
ADMIN_EMAIL=admin@gpservice.kz
ADMIN_PASSWORD=change-admin-password
```

Change the password before production.

## CMS API

- `GET /api/health` - service status.
- `POST /api/auth/login` - admin login.
- `GET /api/content` - public published content.
- `GET /api/content?type=project&locale=ru` - public filtered content.
- `GET /api/content/:id-or-slug?type=project&locale=ru` - public detail content.
- `POST /api/cms/content` - create CMS item.
- `GET /api/cms/content` - list CMS items.
- `PATCH /api/cms/content/:id` - update CMS item.
- `DELETE /api/cms/content/:id` - delete CMS item.
- `GET /api/media` - list media files.
- `POST /api/media/upload` - upload a media file to S3.
- `POST /api/applications` - public website application form.
- `GET /api/cms/applications` - admin applications list.
- `PATCH /api/cms/applications/:id` - update application status.

Protected endpoints require:

```http
Authorization: Bearer <accessToken>
```

CMS content supports banners, pages, services, projects, gallery items, products, news, reviews, vacancies, contacts and SEO.

## Database

Migrations are used instead of `synchronize: true`.

```bash
cd backend
npm.cmd run migration:run
npm.cmd run migration:revert
npm.cmd run migration:generate
```

Current tables:

- `users`
- `content_items`
- `media_files`
- `content_media`
- `applications`

## What Is Included

- Premium responsive frontend with all major sections from the technical specification.
- Frontend API client for `/api/content`, `/api/applications`, `/api/cms/*` and `/api/media`.
- Real detail routes: `/services/:slug`, `/projects/:slug`, `/news/:slug`.
- Hidden admin panel at `/admin`.
- JWT protected CMS and media upload endpoints.
- PostgreSQL entities and migrations for users, content, media links and applications.
- S3 upload service for photos, videos, documents, banners and other dynamic assets.
- Media picker in admin panel for cover media and galleries.
- Contact form saving applications to backend.
- Neutral gradients and placeholders only. No random internet photos, logos or project images are used.
- SEO metadata, Open Graph, `robots.txt` and `sitemap.xml`.

## Production Notes

Before production launch, configure real domain values in `sitemap.xml` and `robots.txt`, replace default admin credentials, configure real S3 credentials, add HTTPS, and seed the first production CMS content through `/admin`.
