import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-dashboard',
  imports: [CommonModule],
  templateUrl: './employee-dashboard.html',
})
export class EmployeeDashboard {
  protected readonly auth = inject(AuthService);
  private readonly employeeService = inject(EmployeeService);

  // Profile of the logged-in employee (found by email)
  protected readonly profile = computed(() => {
    const user = this.auth.currentUser();
    return user ? this.employeeService.getByEmail(user.email) : undefined;
  });

  protected readonly tasks = computed(() => {
    const profile = this.profile();
    return profile ? this.employeeService.getTasksForEmployee(profile.id) : [];
  });
}
