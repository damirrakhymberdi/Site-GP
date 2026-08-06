import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CmsController } from './cms.controller';
import { CmsService } from './cms.service';
import { ContentItem } from './content-item.entity';
import { ContentMedia } from './content-media.entity';
import { PublicContentController } from './public-content.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ContentItem, ContentMedia])],
  controllers: [CmsController, PublicContentController],
  providers: [CmsService],
  exports: [CmsService],
})
export class CmsModule {}
