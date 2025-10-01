import { Module } from '@nestjs/common';
import { DataModule } from 'src/data/data.module';
import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';

@Module({
  imports: [DataModule],
  controllers: [BookingController],
  providers: [BookingService],
})
export class BookingModule {}
