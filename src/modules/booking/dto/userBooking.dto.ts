import { Exclude, Expose, Type } from 'class-transformer';
import { RoomDto } from 'src/modules/room/dto/room.dto';
import { PublicUserDto } from 'src/modules/user/dto/publicUser.dto';

@Exclude()
export class UserBookingDto {
  @Expose()
  id: number;

  @Expose()
  roomId: number;

  @Exclude()
  userId: number;

  @Expose()
  @Type(() => Date)
  startTime: Date;

  @Expose()
  @Type(() => Date)
  endTime: Date;

  @Expose()
  @Type(() => RoomDto)
  room: RoomDto;

  @Exclude()
  @Type(() => PublicUserDto)
  user: PublicUserDto;
}
