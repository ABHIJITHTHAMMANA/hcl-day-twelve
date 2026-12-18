import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Unauthorized } from './unauthorized';

describe('Unauthorized', () => {
  it('should show the access denied message', async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Unauthorized],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(Unauthorized);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Access Denied');
    expect(el.textContent).toContain('Go to Login');
  });
});
