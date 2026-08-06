import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { MediaFile } from '../media/media-file.entity';
import { ContentMedia } from './content-media.entity';
import { ContentStatus } from './content-status.enum';
import { ContentType } from './content-type.enum';

@Entity('content_items')
@Index(['type', 'slug'], { unique: true })
export class ContentItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'enum', enum: ContentType, enumName: 'content_type_enum' })
  type: ContentType;

  @Column({ type: 'enum', enum: ContentStatus, enumName: 'content_status_enum', default: ContentStatus.Draft })
  status: ContentStatus;

  @Column()
  title: string;

  @Column()
  slug: string;

  @Column({ type: 'text', nullable: true })
  summary?: string;

  @Column({ type: 'text', nullable: true })
  body?: string;

  @Column({ default: 'ru' })
  locale: string;

  @Column({ nullable: true })
  city?: string;

  @Column({ nullable: true })
  year?: string;

  @Column({ nullable: true })
  area?: string;

  @Column({ nullable: true })
  category?: string;

  @Column({ nullable: true })
  coverMediaId?: string;

  @ManyToOne(() => MediaFile, { nullable: true, onDelete: 'SET NULL', eager: true })
  @JoinColumn({ name: 'coverMediaId' })
  coverMedia?: MediaFile;

  @OneToMany(() => ContentMedia, (contentMedia) => contentMedia.contentItem, {
    cascade: true,
  })
  mediaItems: ContentMedia[];

  @Column({ type: 'jsonb', default: [] })
  gallery: string[];

  @Column({ type: 'jsonb', default: [] })
  videoUrls: string[];

  @Column({ type: 'jsonb', default: [] })
  workItems: string[];

  @Column({ type: 'jsonb', default: {} })
  attributes: Record<string, unknown>;

  @Column({ type: 'jsonb', default: {} })
  seo: {
    title?: string;
    description?: string;
    keywords?: string[];
  };

  @Column({ type: 'timestamptz', nullable: true })
  publishedAt?: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
