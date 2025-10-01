import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { CreateRoomDto } from './dto/createRoom.dto';
import { RoomRepository } from 'src/data/repositories/room.repository';
import { plainToInstance } from 'class-transformer';
import { RoomDto } from './dto/room.dto';
import { FindAvailableRoomsDto } from './dto/findAvailableRooms.dto';

@Injectable()
export class RoomService {
  constructor(private readonly roomRepository: RoomRepository) {}

  async create({ name, capacity }: CreateRoomDto) {
    const existingRoom = await this.roomRepository.findByName(name);
    if (existingRoom) {
      throw new ConflictException(`Room with name '${name}' already exists`);
    }
    const room = await this.roomRepository.create({ name, capacity });
    return plainToInstance(RoomDto, room);
  }

  async findAll(): Promise<RoomDto[]> {
    const rooms = await this.roomRepository.findAll();
    return plainToInstance(RoomDto, rooms);
  }

  async findAvailableRooms({ startTime, endTime }: FindAvailableRoomsDto) {
    if (startTime >= endTime)
      throw new BadRequestException('End time must be after start time');
    if (startTime < new Date())
      throw new BadRequestException('Start time can`t be in the past');
    const rooms = await this.roomRepository.findAvailable(startTime, endTime);
    return plainToInstance(RoomDto, rooms);
  }
}
