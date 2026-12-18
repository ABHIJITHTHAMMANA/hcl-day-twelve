export type Role = 'ADMIN' | 'EMPLOYEE';

/** The logged-in user that is saved in localStorage. */
export interface AuthUser {
  email: string;
  name: string;
  role: Role;
}
