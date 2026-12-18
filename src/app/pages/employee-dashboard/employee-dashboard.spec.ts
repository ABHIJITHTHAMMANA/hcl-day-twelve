import { TestBed } from '@angular/core/testing';
import { EmployeeDashboard } from './employee-dashboard';
import { AuthService } from '../../services/auth.service';

describe('EmployeeDashboard', () => {
  let el: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({ imports: [EmployeeDashboard] }).compileComponents();
    TestBed.inject(AuthService).login('employee@gmail.com', 'Employee@123');
    const fixture = TestBed.createComponent(EmployeeDashboard);
    await fixture.whenStable();
    el = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => localStorage.clear());

  it('should show a welcome message and the profile', () => {
    expect(el.querySelector('h1')?.textContent).toContain('Welcome, Sneha Reddy');
    expect(el.textContent).toContain('UI/UX Designer');
    expect(el.textContent).toContain('employee@gmail.com');
  });

  it('should list the assigned tasks with a badge for every status', () => {
    expect(el.querySelectorAll('tbody tr').length).toBe(5);
    expect(el.querySelector('.text-bg-warning')?.textContent).toContain('Pending');
    expect(el.querySelector('.text-bg-primary')?.textContent).toContain('In Progress');
    expect(el.querySelector('.text-bg-success')?.textContent).toContain('Completed');
  });
});
