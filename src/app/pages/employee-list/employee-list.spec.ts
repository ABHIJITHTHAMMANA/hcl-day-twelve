import { TestBed } from '@angular/core/testing';
import { EmployeeList } from './employee-list';

describe('EmployeeList', () => {
  let el: HTMLElement;
  let fixture: ReturnType<typeof TestBed.createComponent<EmployeeList>>;

  const rows = () => el.querySelectorAll('tbody tr').length;
  const click = async (selector: string) => {
    (el.querySelector(selector) as HTMLButtonElement).click();
    await fixture.whenStable();
  };
  const type = (selector: string, value: string) => {
    const input = el.querySelector(selector) as HTMLInputElement;
    input.value = value;
    input.dispatchEvent(new Event('input'));
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [EmployeeList] }).compileComponents();
    fixture = TestBed.createComponent(EmployeeList);
    await fixture.whenStable();
    el = fixture.nativeElement as HTMLElement;
  });

  it('should list 6 employees with Edit and Delete buttons', () => {
    expect(rows()).toBe(6);
    expect(el.textContent).toContain('Add Employee');
    expect(el.querySelectorAll('.btn-outline-primary').length).toBe(6);
    expect(el.querySelectorAll('.btn-outline-danger').length).toBe(6);
  });

  it('should delete an employee after confirmation', async () => {
    await click('.btn-outline-danger');
    expect(el.textContent).toContain('Delete Arjun Mehta?');
    await click('.btn-danger');
    expect(rows()).toBe(5);
  });

  it('should add a new employee', async () => {
    await click('.btn-success');
    type('#empName', 'Test User');
    type('#empEmail', 'test.user@company.com');
    type('#empDept', 'QA');
    type('#empDesig', 'Tester');
    (el.querySelector('form') as HTMLFormElement).dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    expect(rows()).toBe(7);
    expect(el.textContent).toContain('Test User');
  });
});
