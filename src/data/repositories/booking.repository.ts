// booking.repository.ts
import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma';

@Injectable()
export class BookingRepository {
  constructor(private readonly prismaService: PrismaService) {}

  findAll() {
    return this.prismaService.booking.findMany({
      where: {
        deletedAt: null,
      },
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

  async create(data: {
    roomId: number;
    userId: number;
    startTime: Date;
    endTime: Date;
  }) {
    const { roomId, userId, startTime, endTime } = data;
    return this.prismaService.$transaction(
      async (tx) => {
        const overlapping = await tx.booking.findFirst({
          where: {
            roomId,
            deletedAt: null,
            AND: [
              { startTime: { lt: endTime } },
              { endTime: { gt: startTime } },
            ],
          },
        });

        if (overlapping) {
          throw new ConflictException(
            'Room is already booked during the requested time period',
          );
        }
        return tx.booking.create({
          data: { roomId, userId, startTime, endTime },
          include: {
            room: true,
            user: { select: { id: true, username: true, email: true } },
          },
        });
      },
      { isolationLevel: 'Serializable' },
    );
  }

  async findById(id: number) {
    return this.prismaService.booking.findUnique({
      where: { id, deletedAt: null },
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
      where: {
        userId,
        deletedAt: null,
      },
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
      where: { roomId, deletedAt: null },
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
    return this.prismaService.booking.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });
  }
}
