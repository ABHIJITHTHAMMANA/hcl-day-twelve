import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';

/** Employee table with Add, Edit and Delete (static in-memory data). */
@Component({
  selector: 'app-employee-list',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-list.html',
})
export class EmployeeList {
  private readonly fb = inject(FormBuilder);
  private readonly employeeService = inject(EmployeeService);

  protected readonly employees = this.employeeService.employees;

  protected readonly showForm = signal(false);
  protected readonly editingId = signal<number | null>(null);
  protected readonly deleteCandidateId = signal<number | null>(null);
  protected readonly formError = signal('');

  protected readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    department: ['', Validators.required],
    designation: ['', Validators.required],
  });

  protected trackById(_index: number, employee: Employee): number {
    return employee.id;
  }

  protected startAdd(): void {
    this.form.reset({ name: '', email: '', department: '', designation: '' });
    this.editingId.set(null);
    this.formError.set('');
    this.showForm.set(true);
  }

  protected startEdit(employee: Employee): void {
    this.form.reset({
      name: employee.name,
      email: employee.email,
      department: employee.department,
      designation: employee.designation,
    });
    this.editingId.set(employee.id);
    this.formError.set('');
    this.showForm.set(true);
  }

  protected cancelForm(): void {
    this.showForm.set(false);
    this.editingId.set(null);
    this.formError.set('');
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const id = this.editingId();

    const duplicate = this.employees().some(
      (e) => e.email.toLowerCase() === value.email.toLowerCase() && e.id !== id
    );
    if (duplicate) {
      this.formError.set('An employee with this email already exists.');
      return;
    }

    if (id === null) {
      this.employeeService.add(value);
    } else {
      this.employeeService.update(id, value);
    }
    this.cancelForm();
  }

  protected askDelete(employee: Employee): void {
    this.deleteCandidateId.set(employee.id);
  }

  protected cancelDelete(): void {
    this.deleteCandidateId.set(null);
  }

  protected confirmDelete(employee: Employee): void {
    this.employeeService.remove(employee.id);
    this.deleteCandidateId.set(null);
  }
}
