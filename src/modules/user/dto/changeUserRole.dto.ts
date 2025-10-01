import { IsEnum } from 'class-validator';
import { UserRole } from 'prisma/generated';

export class UpdateUserRoleDto {
  @IsEnum(UserRole)
  role: UserRole;
}
