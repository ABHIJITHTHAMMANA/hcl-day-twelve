import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { EmployeeService } from '../../services/employee.service';
import { EmployeeList } from '../employee-list/employee-list';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, EmployeeList],
  templateUrl: './admin-dashboard.html',
})
export class AdminDashboard {
  protected readonly auth = inject(AuthService);
  protected readonly employeeService = inject(EmployeeService);
}
