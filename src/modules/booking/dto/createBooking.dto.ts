import { Type } from 'class-transformer';
import { IsDate, IsInt } from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  roomId: number;

  @IsInt()
  userId: number;

  @Type(() => Date)
  @IsDate()
  startTime: Date;

  @Type(() => Date)
  @IsDate()
  endTime: Date;
}
