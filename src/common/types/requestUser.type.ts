import { UserRole } from 'prisma/generated';

export interface UserPayload {
  id: number;
  role: UserRole;
}

declare module 'express' {
  interface Request {
    user: UserPayload;
  }
}
