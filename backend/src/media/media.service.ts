import { CreateBucketCommand, HeadBucketCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { randomUUID } from 'crypto';
import { Repository } from 'typeorm';
import { MediaFile } from './media-file.entity';
import { UploadedFile } from './uploaded-file.type';

@Injectable()
export class MediaService {
  private readonly s3: S3Client;
  private readonly bucket: string;
  private readonly publicUrl: string;
  private bucketReady = false;

  constructor(
    private readonly config: ConfigService,
    @InjectRepository(MediaFile)
    private readonly mediaRepository: Repository<MediaFile>,
  ) {
    this.bucket = this.config.get<string>('S3_BUCKET', 'gp-group-media');
    this.publicUrl = this.config.get<string>('S3_PUBLIC_URL', `http://localhost:9000/${this.bucket}`);
    this.s3 = new S3Client({
      region: this.config.get<string>('S3_REGION', 'us-east-1'),
      endpoint: this.config.get<string>('S3_ENDPOINT'),
      forcePathStyle: true,
      credentials: {
        accessKeyId: this.config.get<string>('S3_ACCESS_KEY_ID', ''),
        secretAccessKey: this.config.get<string>('S3_SECRET_ACCESS_KEY', ''),
      },
    });
  }

  findAll() {
    return this.mediaRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async upload(file: UploadedFile, metadata: { alt?: string; folder?: string }) {
    await this.ensureBucket();
    const extension = file.originalname.split('.').pop();
    const folder = metadata.folder ?? 'uploads';
    const storageKey = `${folder}/${randomUUID()}${extension ? `.${extension}` : ''}`;

    await this.s3.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: storageKey,
        Body: file.buffer,
        ContentType: file.mimetype,
      }),
    );

    const media = this.mediaRepository.create({
      originalName: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
      storageKey,
      url: `${this.publicUrl.replace(/\/$/, '')}/${storageKey}`,
      alt: metadata.alt,
      folder,
    });

    return this.mediaRepository.save(media);
  }

  private async ensureBucket() {
    if (this.bucketReady) {
      return;
    }

    try {
      await this.s3.send(new HeadBucketCommand({ Bucket: this.bucket }));
    } catch {
      await this.s3.send(new CreateBucketCommand({ Bucket: this.bucket }));
    }

    this.bucketReady = true;
  }
}
