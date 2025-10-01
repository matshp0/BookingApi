import {
  Injectable,
  ConflictException,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { CreateBookingDto } from './dto/createBooking.dto';
import { BookingRepository } from 'src/data/repositories/booking.repository';
import { RoomRepository } from 'src/data/repositories/room.repository';
import { UserRepository } from 'src/data/repositories/user.repository';
import { plainToInstance } from 'class-transformer';
import { BookingDto } from './dto/booking.dto';
import { UserPayload } from 'src/common/types/requestUser.type';

@Injectable()
export class BookingService {
  constructor(
    private readonly bookingRepository: BookingRepository,
    private readonly roomRepository: RoomRepository,
    private readonly userRepository: UserRepository,
  ) {}

  async findAll() {
    const bookings = await this.bookingRepository.findAll();
    return plainToInstance(BookingDto, bookings);
  }

  async create({ roomId, userId, startTime, endTime }: CreateBookingDto) {
    if (startTime >= endTime)
      throw new BadRequestException('End time must be after start time');
    if (startTime < new Date())
      throw new BadRequestException('Cannot book in the past');
    const [room, user] = await Promise.all([
      this.roomRepository.findById(roomId),
      this.userRepository.findById(userId),
    ]);
    if (!room) {
      throw new NotFoundException(`Room with ID ${roomId} not found`);
    }
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }
    const overlappingBookings =
      await this.bookingRepository.findOverlappingBookings(
        roomId,
        startTime,
        endTime,
      );
    if (overlappingBookings.length > 0) {
      throw new ConflictException(
        `Room is already booked during the requested time period`,
      );
    }
    const booking = this.bookingRepository.create({
      roomId,
      userId,
      startTime,
      endTime,
    });
    return plainToInstance(BookingDto, booking);
  }

  async delete(bookingId: number, { id: userId, role }: UserPayload) {
    const booking = await this.bookingRepository.findById(bookingId);
    if (!booking) {
      throw new NotFoundException(`Booking with ID ${bookingId} not found`);
    }
    if (role !== 'admin' && booking.userId !== userId) {
      throw new ForbiddenException(
        'You do not have permission to delete this booking',
      );
    }
    return this.bookingRepository.delete(bookingId);
  }
}
