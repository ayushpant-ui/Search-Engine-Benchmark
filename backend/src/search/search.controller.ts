import { Controller, Get, Post, Query } from '@nestjs/common';
import { NormalSearchService } from '../search/services/normal-search.service.js';
import { FullTextSearchService } from '../search/services/fulltext-search.service.js';

@Controller('search')
export class SearchController {
  constructor(
    private readonly normalSearchService: NormalSearchService,
    private readonly fullTextSearchService: FullTextSearchService
  ) {}

  @Get('normal')
  normalSearch(@Query('q') query: string) {
    return this.normalSearchService.search(query);
  }

  @Get('fulltext')
   fulltextSearch(@Query('q') query: string) {
    return this.fullTextSearchService.search(query);
   }

}
