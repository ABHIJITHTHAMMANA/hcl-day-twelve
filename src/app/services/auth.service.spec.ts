import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => localStorage.clear());

  it('should log in the admin and save the user in localStorage', () => {
    const auth = TestBed.inject(AuthService);
    expect(auth.login('admin@gmail.com', 'Admin@123')).toBe(true);
    expect(auth.role()).toBe('ADMIN');
    expect(JSON.parse(localStorage.getItem('currentUser') ?? '{}').email).toBe('admin@gmail.com');
  });

  it('should log in the employee', () => {
    const auth = TestBed.inject(AuthService);
    expect(auth.login('employee@gmail.com', 'Employee@123')).toBe(true);
    expect(auth.role()).toBe('EMPLOYEE');
  });

  it('should reject wrong credentials and store nothing', () => {
    const auth = TestBed.inject(AuthService);
    expect(auth.login('admin@gmail.com', 'nope')).toBe(false);
    expect(auth.isLoggedIn()).toBe(false);
    expect(localStorage.getItem('currentUser')).toBeNull();
  });

  it('should clear localStorage on logout', () => {
    const auth = TestBed.inject(AuthService);
    auth.login('admin@gmail.com', 'Admin@123');
    auth.logout();
    expect(auth.isLoggedIn()).toBe(false);
    expect(localStorage.getItem('currentUser')).toBeNull();
  });

  it('should ignore a role edited by hand inside localStorage', () => {
    localStorage.setItem('currentUser', JSON.stringify({ email: 'employee@gmail.com', name: 'x', role: 'ADMIN' }));
    const auth = TestBed.inject(AuthService);
    expect(auth.role()).toBe('EMPLOYEE');
  });

  it('should ignore corrupted localStorage data', () => {
    localStorage.setItem('currentUser', '{not json');
    expect(TestBed.inject(AuthService).isLoggedIn()).toBe(false);
  });
});
