import { Exclude, Expose } from 'class-transformer';
import { UserRole } from 'prisma/generated';

export class PrivateUserDto {
  @Expose()
  id: number;

  @Expose()
  username: string;

  @Expose()
  email: string;

  @Expose()
  role: UserRole;

  @Exclude()
  passwordHash: string;

  @Exclude()
  createdAt: string;

  @Exclude()
  updatedAt: string;
}
