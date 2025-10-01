import { Module } from '@nestjs/common';
import { PrismaService } from './prisma';
import { UserRepository } from './repositories/user.repository';
import { BookingRepository } from './repositories/booking.repository';
import { RoomRepository } from './repositories/room.repository';

@Module({
  providers: [PrismaService, UserRepository, BookingRepository, RoomRepository],
  exports: [UserRepository, BookingRepository, RoomRepository],
})
export class DataModule {}
