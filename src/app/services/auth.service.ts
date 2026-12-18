import { Injectable, computed, signal } from '@angular/core';
import { AuthUser, Role } from '../models/user.model';

interface StaticCredential extends AuthUser {
  password: string;
}

/**
 * Static credentials (for practice only – real applications must
 * authenticate against a back end and never keep passwords in the front end).
 */
const USERS: StaticCredential[] = [
  { email: 'admin@gmail.com', password: 'Admin@123', name: 'Admin', role: 'ADMIN' },
  { email: 'employee@gmail.com', password: 'Employee@123', name: 'Sneha Reddy', role: 'EMPLOYEE' },
];

const STORAGE_KEY = 'currentUser';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // Signals let the header and other components update automatically.
  private readonly userState = signal<AuthUser | null>(this.readStoredUser());

  readonly currentUser = this.userState.asReadonly();
  readonly isLoggedIn = computed(() => this.userState() !== null);
  readonly role = computed<Role | null>(() => this.userState()?.role ?? null);

  /** Returns true and stores the user in localStorage when the credentials are correct. */
  login(email: string, password: string): boolean {
    const match = USERS.find(
      (u) => u.email === email.trim().toLowerCase() && u.password === password
    );
    if (!match) {
      return false;
    }
    const user: AuthUser = { email: match.email, name: match.name, role: match.role };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch {
      // Storage may be blocked; the user stays logged in for this session only.
    }
    this.userState.set(user);
    return true;
  }

  /** Clears the stored user so protected pages can no longer be opened. */
  logout(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    this.userState.set(null);
  }

  /** Path of the dashboard that belongs to a role. */
  dashboardFor(role: Role | null): string {
    if (role === 'ADMIN') return '/admin/dashboard';
    if (role === 'EMPLOYEE') return '/employee/dashboard';
    return '/login';
  }

  /**
   * Reads the saved user. The role is taken from the static user list (by email),
   * so editing the role value inside localStorage does not give extra access.
   */
  private readStoredUser(): AuthUser | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const saved = JSON.parse(raw) as Partial<AuthUser>;
      const known = USERS.find((u) => u.email === saved.email);
      return known ? { email: known.email, name: known.name, role: known.role } : null;
    } catch {
      return null;
    }
  }
}
