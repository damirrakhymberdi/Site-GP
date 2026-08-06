import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MediaService } from '../media/media.service';
import { UploadedFile } from '../media/uploaded-file.type';
import { Application } from './application.entity';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationDto } from './dto/update-application.dto';

@Injectable()
export class ApplicationsService {
  constructor(
    @InjectRepository(Application)
    private readonly applicationsRepository: Repository<Application>,
    private readonly mediaService: MediaService,
  ) {}

  async create(dto: CreateApplicationDto, resume?: UploadedFile) {
    const application = this.applicationsRepository.create(dto);

    if (resume) {
      const media = await this.mediaService.upload(resume, { folder: 'resumes' });
      application.resumeUrl = media.url;
    }

    return this.applicationsRepository.save(application);
  }

  findAll() {
    return this.applicationsRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async update(id: string, dto: UpdateApplicationDto) {
    const application = await this.applicationsRepository.findOne({ where: { id } });

    if (!application) {
      throw new NotFoundException('Application not found');
    }

    Object.assign(application, dto);

    return this.applicationsRepository.save(application);
  }
}
