import 'reflect-metadata';
import { config } from 'dotenv';
import { DataSource } from 'typeorm';
import { Application } from '../applications/application.entity';
import { ContentItem } from '../cms/content-item.entity';
import { ContentMedia } from '../cms/content-media.entity';
import { MediaFile } from '../media/media-file.entity';
import { User } from '../users/user.entity';

config();

export default new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST ?? 'localhost',
  port: Number(process.env.DATABASE_PORT ?? 5432),
  username: process.env.DATABASE_USER ?? 'gp',
  password: process.env.DATABASE_PASSWORD ?? 'gp_password',
  database: process.env.DATABASE_NAME ?? 'gp_group',
  entities: [Application, ContentItem, ContentMedia, MediaFile, User],
  migrations: ['src/database/migrations/*.ts'],
  synchronize: false,
});
