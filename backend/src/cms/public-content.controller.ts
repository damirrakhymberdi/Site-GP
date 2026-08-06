import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { CmsService } from './cms.service';
import { ContentType } from './content-type.enum';

@ApiTags('public content')
@Controller('content')
export class PublicContentController {
  constructor(private readonly cmsService: CmsService) {}

  @Get()
  @ApiQuery({ name: 'type', enum: ContentType, required: false })
  @ApiQuery({ name: 'locale', required: false })
  findPublished(@Query('type') type?: ContentType, @Query('locale') locale?: string) {
    return this.cmsService.findPublished(type, locale);
  }

  @Get(':id')
  @ApiQuery({ name: 'type', enum: ContentType, required: false })
  @ApiQuery({ name: 'locale', required: false })
  findOne(
    @Param('id') id: string,
    @Query('type') type?: ContentType,
    @Query('locale') locale?: string,
  ) {
    return this.cmsService.findPublishedByIdentifier(id, { type, locale });
  }
}
