import { UserRole } from 'prisma/generated';

export interface TokenPayload {
  id: number;
  role: UserRole;
}
