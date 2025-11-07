import { Controller, Get, Query, Logger } from '@nestjs/common';
import { RecordsService } from './records.service';
import { ListQueryDto } from './dto/list-query.dto';
import { AggregatedQueryDto } from './dto/aggregated-query.dto';
import { ListResponseDto } from './dto/list-response.dto';
import { AggregatedResponseDto } from './dto/aggregated-response.dto';

@Controller()
export class RecordsController {
  private readonly logger = new Logger(RecordsController.name);

  constructor(private readonly recordsService: RecordsService) {}

  @Get('list')
  async getList(@Query() query: ListQueryDto): Promise<ListResponseDto> {
    this.logger.log(`GET /list - ${JSON.stringify(query)}`);
    return this.recordsService.findAll(query);
  }

  @Get('aggregated')
  async getAggregated(
    @Query() query: AggregatedQueryDto,
  ): Promise<AggregatedResponseDto> {
    this.logger.log(`GET /aggregated - ${JSON.stringify(query)}`);
    return this.recordsService.getAggregated(query);
  }
}
