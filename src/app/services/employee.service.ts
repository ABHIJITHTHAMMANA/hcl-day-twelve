import { Injectable, computed, signal } from '@angular/core';
import { Employee } from '../models/employee.model';
import { Task } from '../models/task.model';

/** Static employee and task data (no backend needed for this task). */
@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private readonly employeeState = signal<Employee[]>([
    { id: 1, name: 'Arjun Mehta', email: 'arjun.mehta@company.com', department: 'Engineering', designation: 'Senior Developer', phone: '9876500001', joiningDate: '2021-03-15' },
    { id: 2, name: 'Sneha Reddy', email: 'employee@gmail.com', department: 'Design', designation: 'UI/UX Designer', phone: '9876500002', joiningDate: '2022-07-01' },
    { id: 3, name: 'Rahul Verma', email: 'rahul.verma@company.com', department: 'Finance', designation: 'Accountant', phone: '9876500003', joiningDate: '2020-11-20' },
    { id: 4, name: 'Priya Nair', email: 'priya.nair@company.com', department: 'HR', designation: 'HR Manager', phone: '9876500004', joiningDate: '2019-05-10' },
    { id: 5, name: 'Karthik Rao', email: 'karthik.rao@company.com', department: 'Sales', designation: 'Sales Executive', phone: '9876500005', joiningDate: '2023-01-09' },
    { id: 6, name: 'Anitha Kumari', email: 'anitha.kumari@company.com', department: 'Marketing', designation: 'Marketing Lead', phone: '9876500006', joiningDate: '2021-09-27' },
  ]);

  private readonly tasks: Task[] = [
    { id: 1, employeeId: 2, title: 'Design login page mockups', dueDate: '2026-12-10', status: 'Completed' },
    { id: 2, employeeId: 2, title: 'Update dashboard icons', dueDate: '2026-12-20', status: 'In Progress' },
    { id: 3, employeeId: 2, title: 'Prepare design review slides', dueDate: '2026-12-24', status: 'Pending' },
    { id: 4, employeeId: 2, title: 'Create style guide v2', dueDate: '2026-12-28', status: 'In Progress' },
    { id: 5, employeeId: 2, title: 'Write usability test report', dueDate: '2027-01-05', status: 'Pending' },
    { id: 6, employeeId: 1, title: 'Fix payment API bug', dueDate: '2026-12-19', status: 'In Progress' },
    { id: 7, employeeId: 3, title: 'Prepare quarterly statements', dueDate: '2026-12-31', status: 'Pending' },
  ];

  readonly employees = this.employeeState.asReadonly();
  readonly total = computed(() => this.employeeState().length);

  getByEmail(email: string): Employee | undefined {
    return this.employeeState().find((e) => e.email.toLowerCase() === email.toLowerCase());
  }

  getTasksForEmployee(employeeId: number): Task[] {
    return this.tasks.filter((t) => t.employeeId === employeeId);
  }

  add(data: Pick<Employee, 'name' | 'email' | 'department' | 'designation'>): Employee {
    const nextId = this.employeeState().reduce((max, e) => Math.max(max, e.id), 0) + 1;
    const employee: Employee = {
      id: nextId,
      ...data,
      phone: '-',
      joiningDate: new Date().toISOString().slice(0, 10),
    };
    this.employeeState.update((list) => [...list, employee]);
    return employee;
  }

  update(id: number, changes: Pick<Employee, 'name' | 'email' | 'department' | 'designation'>): void {
    this.employeeState.update((list) => list.map((e) => (e.id === id ? { ...e, ...changes } : e)));
  }

  remove(id: number): void {
    this.employeeState.update((list) => list.filter((e) => e.id !== id));
  }
}
