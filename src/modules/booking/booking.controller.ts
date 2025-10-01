import {
  Controller,
  Post,
  Body,
  Get,
  ParseIntPipe,
  Delete,
  Param,
  HttpCode,
} from '@nestjs/common';
import { BookingService } from './booking.service';
import { CreateBookingDto } from './dto/createBooking.dto';
import { UserRole } from 'prisma/generated';
import { Roles } from 'src/common/decorators/role';
import { User } from 'src/common/decorators/user';
import { UserPayload } from 'src/common/types/requestUser.type';

@Controller('/bookings')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Post('/')
  create(@Body() dto: CreateBookingDto) {
    return this.bookingService.create(dto);
  }

  @Roles([UserRole.admin])
  @Get('/')
  findAll() {
    return this.bookingService.findAll();
  }

  @HttpCode(204)
  @Delete('/:id')
  delete(@Param('id', ParseIntPipe) id: number, @User() user: UserPayload) {
    return this.bookingService.delete(id, user);
  }
}
