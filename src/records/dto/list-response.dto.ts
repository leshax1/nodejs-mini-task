import { Record } from '../entities/record.entity';

export class ListResponseDto {
  data: Record[];
  meta: {
    total: number;
    limit: number;
    offset: number;
  };
}
