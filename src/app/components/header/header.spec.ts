import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Header } from './header';
import { AuthService } from '../../services/auth.service';

describe('Header', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  afterEach(() => localStorage.clear());

  const render = async () => {
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  };

  it('should show Login and no role links when logged out', async () => {
    const el = await render();
    expect(el.textContent).toContain('Login');
    expect(el.textContent).not.toContain('Logout');
    expect(el.querySelectorAll('.nav-link').length).toBe(0);
  });

  it('should show admin links and Logout for an admin', async () => {
    TestBed.inject(AuthService).login('admin@gmail.com', 'Admin@123');
    const el = await render();
    expect(el.textContent).toContain('Logout');
    expect(el.textContent).toContain('Employees');
    expect(el.textContent).not.toContain('My Dashboard');
  });

  it('should show only the employee link for an employee', async () => {
    TestBed.inject(AuthService).login('employee@gmail.com', 'Employee@123');
    const el = await render();
    expect(el.textContent).toContain('My Dashboard');
    expect(el.textContent).not.toContain('Admin Dashboard');
    expect(el.textContent).not.toContain('Employees');
  });
});
