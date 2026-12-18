import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree, provideRouter } from '@angular/router';
import { authGuard } from './auth.guard';
import { roleGuard } from './role.guard';
import { AuthService } from '../services/auth.service';

describe('Route guards', () => {
  const route = {} as ActivatedRouteSnapshot;
  const state = {} as RouterStateSnapshot;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  afterEach(() => localStorage.clear());

  const run = (guard: typeof authGuard) =>
    TestBed.runInInjectionContext(() => guard(route, state));

  const target = (result: unknown): string =>
    TestBed.inject(Router).serializeUrl(result as UrlTree);

  it('authGuard sends an anonymous user to /login', () => {
    expect(target(run(authGuard))).toBe('/login');
  });

  it('authGuard allows a logged-in user', () => {
    TestBed.inject(AuthService).login('employee@gmail.com', 'Employee@123');
    expect(run(authGuard)).toBe(true);
  });

  it('roleGuard sends an anonymous user to /login', () => {
    expect(target(run(roleGuard('ADMIN')))).toBe('/login');
  });

  it('roleGuard allows the matching role', () => {
    TestBed.inject(AuthService).login('admin@gmail.com', 'Admin@123');
    expect(run(roleGuard('ADMIN'))).toBe(true);
  });

  it('roleGuard sends the wrong role to /unauthorized', () => {
    TestBed.inject(AuthService).login('employee@gmail.com', 'Employee@123');
    expect(target(run(roleGuard('ADMIN')))).toBe('/unauthorized');
  });

  it('blocks protected pages again after logout', () => {
    const auth = TestBed.inject(AuthService);
    auth.login('admin@gmail.com', 'Admin@123');
    expect(run(authGuard)).toBe(true);
    auth.logout();
    expect(target(run(authGuard))).toBe('/login');
  });
});
