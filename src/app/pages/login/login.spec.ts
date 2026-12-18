import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Login } from './login';
import { routes } from '../../app.routes';

describe('Login', () => {
  let harness: RouterTestingHarness;
  let el: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [provideRouter(routes)],
    }).compileComponents();
    harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/login', Login);
    el = harness.routeNativeElement as HTMLElement;
  });

  afterEach(() => localStorage.clear());

  async function submit(email: string, password: string): Promise<void> {
    const emailInput = el.querySelector('#email') as HTMLInputElement;
    const passInput = el.querySelector('#password') as HTMLInputElement;
    emailInput.value = email;
    emailInput.dispatchEvent(new Event('input'));
    passInput.value = password;
    passInput.dispatchEvent(new Event('input'));
    (el.querySelector('form') as HTMLFormElement).dispatchEvent(new Event('submit'));
    await harness.fixture.whenStable();
  }

  it('should show an error for invalid credentials', async () => {
    await submit('admin@gmail.com', 'wrong');
    expect(el.querySelector('.alert-danger')?.textContent).toContain('Invalid email or password');
    expect(localStorage.getItem('currentUser')).toBeNull();
  });

  it('should show validation messages for empty fields', async () => {
    await submit('', '');
    expect(el.textContent).toContain('Email is required.');
    expect(el.textContent).toContain('Password is required.');
  });

  it('should send the admin to the admin dashboard and save the user', async () => {
    await submit('admin@gmail.com', 'Admin@123');
    expect(TestBed.inject(Router).url).toBe('/admin/dashboard');
    expect(JSON.parse(localStorage.getItem('currentUser') ?? '{}').role).toBe('ADMIN');
  });

  it('should send the employee to the employee dashboard', async () => {
    await submit('employee@gmail.com', 'Employee@123');
    expect(TestBed.inject(Router).url).toBe('/employee/dashboard');
  });
});
