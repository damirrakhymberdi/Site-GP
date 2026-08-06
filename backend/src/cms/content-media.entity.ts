import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { MediaFile } from '../media/media-file.entity';
import { ContentItem } from './content-item.entity';

export enum ContentMediaType {
  Image = 'image',
  Video = 'video',
  Document = 'document',
}

@Entity('content_media')
export class ContentMedia {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  contentItemId: string;

  @ManyToOne(() => ContentItem, (contentItem) => contentItem.mediaItems, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'contentItemId' })
  contentItem: ContentItem;

  @Column()
  mediaFileId: string;

  @ManyToOne(() => MediaFile, { eager: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'mediaFileId' })
  mediaFile: MediaFile;

  @Column({ default: 0 })
  sortOrder: number;

  @Column({ type: 'enum', enum: ContentMediaType, enumName: 'content_media_type_enum', default: ContentMediaType.Image })
  type: ContentMediaType;

  @CreateDateColumn()
  createdAt: Date;
}
