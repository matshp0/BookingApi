import { SetMetadata } from '@nestjs/common';
import { UserRole } from 'prisma/generated';

export const ROLE_KEY = 'chatPermission';
export const Roles = (role: UserRole[]) => SetMetadata(ROLE_KEY, role);
