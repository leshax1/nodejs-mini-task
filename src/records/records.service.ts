import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Record } from './entities/record.entity';
import { ListQueryDto } from './dto/list-query.dto';
import { AggregatedQueryDto } from './dto/aggregated-query.dto';
import { ListResponseDto } from './dto/list-response.dto';
import { AggregatedResponseDto } from './dto/aggregated-response.dto';

@Injectable()
export class RecordsService {
  private readonly logger = new Logger(RecordsService.name);

  constructor(
    @InjectRepository(Record)
    private recordsRepository: Repository<Record>,
  ) {}

  async findAll(query: ListQueryDto): Promise<ListResponseDto> {
    this.logger.log(`Finding records with query: ${JSON.stringify(query)}`);

    const {
      limit = 50,
      offset = 0,
      sort = 'created_at',
      order = 'desc',
    } = query;

    const [data, total] = await this.recordsRepository.findAndCount({
      take: limit,
      skip: offset,
      order: {
        [sort]: order.toUpperCase() as 'ASC' | 'DESC',
      },
    });

    return {
      data,
      meta: {
        total,
        limit,
        offset,
      },
    };
  }

  async getAggregated(
    query: AggregatedQueryDto,
  ): Promise<AggregatedResponseDto> {
    this.logger.log(
      `Getting aggregated data for range [${query.from}, ${query.to}]`,
    );

    const { from, to } = query;

    const [beforeCount, insideCount, afterCount] = await Promise.all([
      this.recordsRepository
        .createQueryBuilder('record')
        .where('record.value < :from', { from })
        .getCount(),
      this.recordsRepository
        .createQueryBuilder('record')
        .where('record.value >= :from', { from })
        .andWhere('record.value <= :to', { to })
        .getCount(),
      this.recordsRepository
        .createQueryBuilder('record')
        .where('record.value > :to', { to })
        .getCount(),
    ]);

    return {
      before: beforeCount,
      inside: insideCount,
      after: afterCount,
    };
  }
}
