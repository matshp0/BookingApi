import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { DataModule } from 'src/data/data.module';

@Module({
  providers: [UserService],
  controllers: [UserController],
  imports: [DataModule],
})
export class UserModule {
  constructor() {}
}
