import { Module } from '@nestjs/common';
import { DataModule } from 'src/data/data.module';
import { RoomController } from './room.controller';
import { RoomService } from './room.service';

@Module({
  imports: [DataModule],
  controllers: [RoomController],
  providers: [RoomService],
})
export class RoomModule {}
