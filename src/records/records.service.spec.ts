import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { RecordsService } from './records.service';
import { Record } from './entities/record.entity';
import { AggregatedQueryDto } from './dto/aggregated-query.dto';

describe('RecordsService', () => {
  let service: RecordsService;

  const mockRepository = {
    findAndCount: jest.fn(),
    createQueryBuilder: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RecordsService,
        {
          provide: getRepositoryToken(Record),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<RecordsService>(RecordsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getAggregated', () => {
    it('should return aggregated counts for value ranges', async () => {
      const query: AggregatedQueryDto = { from: 10, to: 100 };

      const mockQueryBuilder = {
        where: jest.fn().mockReturnThis(),
        andWhere: jest.fn().mockReturnThis(),
        getCount: jest.fn(),
      };

      mockRepository.createQueryBuilder.mockReturnValue(mockQueryBuilder);
      mockQueryBuilder.getCount
        .mockResolvedValueOnce(5) // before
        .mockResolvedValueOnce(10) // inside
        .mockResolvedValueOnce(3); // after

      const result = await service.getAggregated(query);

      expect(result).toEqual({
        before: 5,
        inside: 10,
        after: 3,
      });

      expect(mockRepository.createQueryBuilder).toHaveBeenCalledTimes(3);
      expect(mockQueryBuilder.where).toHaveBeenCalledWith(
        'record.value < :from',
        { from: 10 },
      );
      expect(mockQueryBuilder.where).toHaveBeenCalledWith(
        'record.value >= :from',
        { from: 10 },
      );
      expect(mockQueryBuilder.where).toHaveBeenCalledWith(
        'record.value > :to',
        { to: 100 },
      );
    });
  });
});
