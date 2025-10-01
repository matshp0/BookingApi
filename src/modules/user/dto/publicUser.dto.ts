import { Exclude, Expose } from 'class-transformer';
import { UserRole } from 'prisma/generated';

export class PublicUserDto {
  @Expose()
  id: number;

  @Expose()
  username: string;

  @Exclude()
  email: string;

  @Exclude()
  role: UserRole;

  @Exclude()
  passwordHash: string;

  @Exclude()
  createdAt: string;

  @Exclude()
  updatedAt: string;
}
