import { Module } from '@nestjs/common';
import { PrismaService } from './prisma';
import { UserRepository } from './repositories/user.repository';

@Module({
  providers: [PrismaService, UserRepository],
  exports: [UserRepository],
})
export class DataModule {}
