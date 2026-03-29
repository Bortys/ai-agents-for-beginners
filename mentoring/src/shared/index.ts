// Shared types and utilities
export type UserRole = 'MENTOR' | 'MENTEE' | 'ADMIN';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
}
