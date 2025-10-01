import { Type } from 'class-transformer';
import { IsDate } from 'class-validator';

export class FindAvailableRoomsDto {
  @Type(() => Date)
  @IsDate()
  startTime: Date;

  @Type(() => Date)
  @IsDate()
  endTime: Date;
}
