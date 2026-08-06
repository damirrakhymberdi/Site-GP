import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CmsService } from './cms.service';
import { ContentStatus } from './content-status.enum';
import { ContentType } from './content-type.enum';
import { CreateContentItemDto } from './dto/create-content-item.dto';
import { UpdateContentItemDto } from './dto/update-content-item.dto';

@ApiTags('cms')
@UseGuards(JwtAuthGuard)
@Controller('cms/content')
export class CmsController {
  constructor(private readonly cmsService: CmsService) {}

  @Post()
  create(@Body() dto: CreateContentItemDto) {
    return this.cmsService.create(dto);
  }

  @Get()
  @ApiQuery({ name: 'type', enum: ContentType, required: false })
  @ApiQuery({ name: 'status', enum: ContentStatus, required: false })
  @ApiQuery({ name: 'locale', required: false })
  findAll(
    @Query('type') type?: ContentType,
    @Query('status') status?: ContentStatus,
    @Query('locale') locale?: string,
  ) {
    return this.cmsService.findAll({ type, status, locale });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cmsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateContentItemDto) {
    return this.cmsService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.cmsService.remove(id);
  }
}
