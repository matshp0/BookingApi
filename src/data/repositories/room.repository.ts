import { Injectable } from '@nestjs/common';
import { Prisma } from 'prisma/generated';
import { PrismaService } from '../prisma';

@Injectable()
export class RoomRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(params: Prisma.RoomCreateInput) {
    return await this.prismaService.room.create({ data: params });
  }

  async findAvailable(startTime: Date, endTime: Date) {
    return await this.prismaService.room.findMany({
      where: {
        NOT: {
          bookings: {
            some: {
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
            },
          },
        },
      },
    });
  }

  async update(
    id: number,
    data: {
      name?: string;
      capacity?: number;
      description?: string;
    },
  ) {
    return this.prismaService.room.update({
      where: { id },
      data,
    });
  }

  async delete(id: number) {
    return this.prismaService.room.delete({
      where: { id },
    });
  }

  async findById(id: number) {
    return this.prismaService.room.findUnique({
      where: { id },
    });
  }

  async findByName(name: string) {
    return this.prismaService.room.findUnique({
      where: { name },
    });
  }

  async findAll() {
    return this.prismaService.room.findMany({
      orderBy: {
        name: 'asc',
      },
    });
  }
}
