import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { AuthService } from './services/auth.service';

describe('App routing', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  afterEach(() => localStorage.clear());

  it('should render header, outlet and footer', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-header')).toBeTruthy();
    expect(el.querySelector('router-outlet')).toBeTruthy();
    expect(el.querySelector('app-footer')).toBeTruthy();
  });

  it('should redirect an anonymous user from every protected route to /login', async () => {
    const harness = await RouterTestingHarness.create();
    for (const url of ['/admin/dashboard', '/admin/employees', '/employee/dashboard']) {
      await harness.navigateByUrl(url);
      expect(TestBed.inject(Router).url).toBe('/login');
    }
  });

  it('should send an employee away from admin pages to /unauthorized', async () => {
    TestBed.inject(AuthService).login('employee@gmail.com', 'Employee@123');
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin/dashboard');
    expect(TestBed.inject(Router).url).toBe('/unauthorized');
    await harness.navigateByUrl('/admin/employees');
    expect(TestBed.inject(Router).url).toBe('/unauthorized');
  });

  it('should send an admin away from the employee dashboard', async () => {
    TestBed.inject(AuthService).login('admin@gmail.com', 'Admin@123');
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/employee/dashboard');
    expect(TestBed.inject(Router).url).toBe('/unauthorized');
  });

  it('should open admin pages for an admin', async () => {
    TestBed.inject(AuthService).login('admin@gmail.com', 'Admin@123');
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin/employees');
    expect(TestBed.inject(Router).url).toBe('/admin/employees');
  });
});
