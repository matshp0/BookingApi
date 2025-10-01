import { Exclude, Expose } from 'class-transformer';

export class RoomDto {
  @Expose()
  id: number;

  @Expose()
  name: string;

  @Expose()
  capacity: number;

  @Exclude()
  description: string;

  @Exclude()
  createdAt: string;

  @Exclude()
  updatedAt: string;
}
