import { UserRole } from 'prisma/generated';

export interface AccessToken {
  type: 'access';
  sub: number;
  role: UserRole;
}
