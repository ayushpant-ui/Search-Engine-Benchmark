import { Module } from '@nestjs/common';
import { SearchController } from './search.controller.js';
import { ElasticSearchService } from './services/elastic-search.service.js';
import { FullTextSearchService } from './services/fulltext-search.service.js';
import { NormalSearchService } from './services/normal-search.service.js';

@Module({
  providers: [ NormalSearchService, FullTextSearchService, ElasticSearchService],
  controllers: [SearchController]
})
export class SearchModule {}
