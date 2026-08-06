import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApplicationStatus } from './application-status.enum';

@Entity('applications')
export class Application {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  phone: string;

  @Column({ nullable: true })
  email?: string;

  @Column({ type: 'text', nullable: true })
  message?: string;

  @Column({ nullable: true })
  serviceType?: string;

  @Column({ nullable: true })
  city?: string;

  @Column({ nullable: true })
  resumeUrl?: string;

  @Column({ type: 'enum', enum: ApplicationStatus, enumName: 'application_status_enum', default: ApplicationStatus.New })
  status: ApplicationStatus;

  @Column({ default: 'website' })
  source: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
