import { Controller, Get, Post, Query } from '@nestjs/common';
import { NormalSearchService } from './search/services/normal-search.service.js';

@Controller('search')
export class AppController {
  constructor( private readonly normalSearchService: NormalSearchService) {}

  @Get('normal')
  normalSearch(@Query('q') query: string) {
    return this.normalSearchService.search(query);
  }

}
