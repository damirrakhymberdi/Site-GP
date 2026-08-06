import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ContentItem } from './content-item.entity';
import { ContentMedia, ContentMediaType } from './content-media.entity';
import { ContentStatus } from './content-status.enum';
import { ContentType } from './content-type.enum';
import { ContentMediaInputDto, CreateContentItemDto } from './dto/create-content-item.dto';
import { UpdateContentItemDto } from './dto/update-content-item.dto';

@Injectable()
export class CmsService {
  constructor(
    @InjectRepository(ContentItem)
    private readonly contentRepository: Repository<ContentItem>,
    @InjectRepository(ContentMedia)
    private readonly contentMediaRepository: Repository<ContentMedia>,
  ) {}

  async create(dto: CreateContentItemDto) {
    const { galleryMedia, ...contentDto } = dto;
    const content = this.contentRepository.create({
      ...contentDto,
      publishedAt:
        dto.status === ContentStatus.Published ? dto.publishedAt ? new Date(dto.publishedAt) : new Date() : undefined,
    });

    const saved = await this.contentRepository.save(content);
    await this.syncGallery(saved.id, galleryMedia);

    return this.findOne(saved.id);
  }

  findAll(filters: { type?: ContentType; status?: ContentStatus; locale?: string }) {
    return this.contentRepository.find({
      where: {
        ...(filters.type ? { type: filters.type } : {}),
        ...(filters.status ? { status: filters.status } : {}),
        ...(filters.locale ? { locale: filters.locale } : {}),
      },
      relations: {
        mediaItems: true,
      },
      order: {
        updatedAt: 'DESC',
      },
    });
  }

  findPublished(type?: ContentType, locale = 'ru') {
    return this.findAll({
      type,
      locale,
      status: ContentStatus.Published,
    });
  }

  async findOne(id: string) {
    const content = await this.contentRepository.findOne({
      where: { id },
      relations: {
        mediaItems: true,
      },
    });

    if (!content) {
      throw new NotFoundException('Content item not found');
    }

    return content;
  }

  async findPublishedByIdentifier(identifier: string, filters: { type?: ContentType; locale?: string }) {
    const content = await this.contentRepository
      .createQueryBuilder('content')
      .leftJoinAndSelect('content.coverMedia', 'coverMedia')
      .leftJoinAndSelect('content.mediaItems', 'mediaItems')
      .leftJoinAndSelect('mediaItems.mediaFile', 'mediaFile')
      .where('(CAST(content.id AS text) = :identifier OR content.slug = :identifier)', { identifier })
      .andWhere('content.status = :status', { status: ContentStatus.Published })
      .andWhere('content.locale = :locale', { locale: filters.locale ?? 'ru' })
      .andWhere(filters.type ? 'content.type = :type' : '1=1', { type: filters.type })
      .getOne();

    if (!content) {
      throw new NotFoundException('Published content item not found');
    }

    return content;
  }

  async update(id: string, dto: UpdateContentItemDto) {
    const content = await this.findOne(id);
    const nextStatus = dto.status ?? content.status;
    const { galleryMedia, ...contentDto } = dto;

    Object.assign(content, {
      ...contentDto,
      publishedAt:
        nextStatus === ContentStatus.Published && !content.publishedAt
          ? dto.publishedAt
            ? new Date(dto.publishedAt)
            : new Date()
          : content.publishedAt,
    });

    await this.contentRepository.save(content);

    if (galleryMedia) {
      await this.syncGallery(content.id, galleryMedia);
    }

    return this.findOne(content.id);
  }

  async remove(id: string) {
    const content = await this.findOne(id);
    await this.contentRepository.remove(content);

    return {
      removed: true,
      id,
    };
  }

  private async syncGallery(contentItemId: string, galleryMedia?: ContentMediaInputDto[]) {
    if (!galleryMedia) {
      return;
    }

    await this.contentMediaRepository.delete({ contentItemId });

    if (galleryMedia.length === 0) {
      return;
    }

    await this.contentMediaRepository.save(
      galleryMedia.map((item, index) =>
        this.contentMediaRepository.create({
          contentItemId,
          mediaFileId: item.mediaFileId,
          sortOrder: item.sortOrder ?? index,
          type: item.type ?? ContentMediaType.Image,
        }),
      ),
    );
  }
}
