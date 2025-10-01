// booking.repository.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma';

@Injectable()
export class BookingRepository {
  constructor(private readonly prismaService: PrismaService) {}

  findAll() {
    return this.prismaService.booking.findMany({
      where: {},
      include: {
        room: true,
        user: {
          select: {
            id: true,
            username: true,
            email: true,
          },
        },
      },
    });
  }

  async findOverlappingBookings(
    roomId: number,
    startTime: Date,
    endTime: Date,
    excludeBookingId?: number,
  ) {
    return this.prismaService.booking.findMany({
      where: {
        roomId,
        AND: [
          {
            startTime: {
              lt: endTime,
            },
          },
          {
            endTime: {
              gt: startTime,
            },
          },
        ],
        ...(excludeBookingId && {
          id: {
            not: excludeBookingId,
          },
        }),
      },
    });
  }

  async create(data: {
    roomId: number;
    userId: number;
    startTime: Date;
    endTime: Date;
  }) {
    return this.prismaService.booking.create({
      data,
      include: {
        room: true,
        user: {
          select: {
            id: true,
            username: true,
            email: true,
          },
        },
      },
    });
  }

  async findById(id: number) {
    return this.prismaService.booking.findUnique({
      where: { id },
      include: {
        room: true,
        user: {
          select: {
            id: true,
            username: true,
            email: true,
          },
        },
      },
    });
  }

  async findByUserId(userId: number) {
    return this.prismaService.booking.findMany({
      where: { userId },
      include: {
        room: true,
      },
      orderBy: {
        startTime: 'asc',
      },
    });
  }

  async findByRoomId(roomId: number) {
    return this.prismaService.booking.findMany({
      where: { roomId },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true,
          },
        },
      },
      orderBy: {
        startTime: 'asc',
      },
    });
  }

  async delete(id: number) {
    return this.prismaService.booking.delete({
      where: { id },
    });
  }
}
