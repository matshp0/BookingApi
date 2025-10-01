import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from 'prisma/generated';
import { PrismaService } from '../prisma';

@Injectable()
export class UserRepository {
  constructor(private readonly prismaService: PrismaService) {}

  async create(params: Prisma.UserCreateInput) {
    return await this.prismaService.user.create({ data: params });
  }

  async findByEmail(email: string) {
    return await this.prismaService.user.findUnique({
      where: {
        email,
      },
    });
  }

  async findByUsername(username: string) {
    return await this.prismaService.user.findUnique({
      where: {
        username,
      },
    });
  }

  async findById(id: number) {
    return await this.prismaService.user.findUnique({
      where: {
        id,
      },
    });
  }

  async updateById(id: number, data: Prisma.UserUpdateInput) {
    try {
      return await this.prismaService.user.update({
        where: {
          id,
        },
        data,
      });
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === 'P2025'
      ) {
        throw new NotFoundException('User not found');
      }
      throw err;
    }
  }
}
