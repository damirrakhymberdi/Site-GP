import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('media_files')
export class MediaFile {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  originalName: string;

  @Column()
  mimeType: string;

  @Column()
  size: number;

  @Column()
  storageKey: string;

  @Column()
  url: string;

  @Column({ nullable: true })
  alt?: string;

  @Column({ nullable: true })
  folder?: string;

  @CreateDateColumn()
  createdAt: Date;
}
