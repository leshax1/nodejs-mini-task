import {
  IsNumber,
  Validate,
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { Type } from 'class-transformer';

@ValidatorConstraint({ name: 'isToGreaterThanFrom', async: false })
export class IsToGreaterThanFromConstraint
  implements ValidatorConstraintInterface
{
  validate(to: number, args: ValidationArguments) {
    const obj = args.object as AggregatedQueryDto;
    return to >= obj.from;
  }

  defaultMessage() {
    return 'to must be greater than or equal to from';
  }
}

export class AggregatedQueryDto {
  @Type(() => Number)
  @IsNumber()
  from: number;

  @Type(() => Number)
  @IsNumber()
  @Validate(IsToGreaterThanFromConstraint)
  to: number;
}
