import { BadRequestException, Body, Controller, Get, Post, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { MediaService } from './media.service';
import { UploadedFile as UploadedMediaFile } from './uploaded-file.type';

@ApiTags('media')
@Controller('media')
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @Get()
  findAll() {
    return this.mediaService.findAll();
  }

  @Post('upload')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
        alt: {
          type: 'string',
        },
        folder: {
          type: 'string',
        },
      },
    },
  })
  upload(
    @UploadedFile() file: UploadedMediaFile,
    @Body() body: { alt?: string; folder?: string },
  ) {
    if (!file) {
      throw new BadRequestException('Файл не был передан');
    }

    return this.mediaService.upload(file, body);
  }
}
