import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import config from 'src/common/config/config';
import configSchema from './common/config/config.schema';
import { UserModule } from './modules/user/user.module';
import { RoomModule } from './modules/room/room.module';
import { BookingModule } from './modules/booking/booking.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [config],
      validationSchema: configSchema,
    }),
    AuthModule,
    UserModule,
    RoomModule,
    BookingModule,
  ],
})
export class AppModule {}
