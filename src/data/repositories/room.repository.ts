import { BadRequestException, Injectable } from '@nestjs/common';
import { Prisma } from 'prisma/generated';
import { PrismaService } from '../prisma';

@Injectable()
export class RoomRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(params: Prisma.RoomCreateInput) {
    try {
      return await this.prismaService.room.create({ data: params });
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === 'P2002'
      ) {
        const repeatedField = err.meta?.target as string[];
        throw new BadRequestException(
          `Room with this ${repeatedField.toString()} already exists`,
        );
      }
      throw err;
    }
  }

  async findAvailable(startTime: Date, endTime: Date) {
    return await this.prismaService.room.findMany({
      where: {
        NOT: {
          bookings: {
            some: {
              OR: [
                {
                  startTime: { lte: endTime },
                  endTime: { gte: startTime },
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

  async findAll() {
    return this.prismaService.room.findMany({
      orderBy: {
        name: 'asc',
      },
    });
  }
}
