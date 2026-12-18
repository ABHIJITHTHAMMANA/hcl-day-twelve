import { TestBed } from '@angular/core/testing';
import { AdminDashboard } from './admin-dashboard';
import { AuthService } from '../../services/auth.service';

describe('AdminDashboard', () => {
  let el: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({ imports: [AdminDashboard] }).compileComponents();
    TestBed.inject(AuthService).login('admin@gmail.com', 'Admin@123');
    const fixture = TestBed.createComponent(AdminDashboard);
    await fixture.whenStable();
    el = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => localStorage.clear());

  it('should show a welcome message and the total employees', () => {
    expect(el.querySelector('h1')?.textContent).toContain('Welcome, Admin');
    expect(el.querySelector('#totalEmployees')?.textContent?.trim()).toBe('6');
  });

  it('should show the employee list with Add, Edit and Delete buttons', () => {
    expect(el.querySelectorAll('tbody tr').length).toBe(6);
    expect(el.textContent).toContain('Add Employee');
    expect(el.textContent).toContain('Edit');
    expect(el.textContent).toContain('Delete');
  });
});
