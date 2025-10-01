import { Controller, Post, Body, Get } from '@nestjs/common';
import { CreateRoomDto } from './dto/createRoom.dto';
import { RoomService } from './room.service';
import { UserRole } from 'prisma/generated';
import { Roles } from 'src/common/decorators/role';
import { RoomDto } from './dto/room.dto';
import { FindAvailableRoomsDto } from './dto/findAvailableRooms.dto';

@Controller('/rooms')
export class RoomController {
  constructor(private readonly roomService: RoomService) {}

  @Roles([UserRole.admin])
  @Post('/')
  create(@Body() dto: CreateRoomDto) {
    return this.roomService.create(dto);
  }

  @Roles([UserRole.admin])
  @Get('/')
  findAll(): Promise<RoomDto[]> {
    return this.roomService.findAll();
  }

  @Get('/available')
  findAvailableRooms(@Body() dto: FindAvailableRoomsDto) {
    return this.roomService.findAvailableRooms(dto);
  }
}
