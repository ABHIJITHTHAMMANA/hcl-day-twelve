import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard';
import { EmployeeList } from './pages/employee-list/employee-list';
import { EmployeeDashboard } from './pages/employee-dashboard/employee-dashboard';
import { Unauthorized } from './pages/unauthorized/unauthorized';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Public routes
  { path: 'login', component: Login, title: 'Login' },
  { path: 'unauthorized', component: Unauthorized, title: 'Unauthorized' },

  // Admin only
  {
    path: 'admin/dashboard',
    component: AdminDashboard,
    canActivate: [authGuard, roleGuard('ADMIN')],
    title: 'Admin Dashboard',
  },
  {
    path: 'admin/employees',
    component: EmployeeList,
    canActivate: [authGuard, roleGuard('ADMIN')],
    title: 'Employees',
  },

  // Employee only
  {
    path: 'employee/dashboard',
    component: EmployeeDashboard,
    canActivate: [authGuard, roleGuard('EMPLOYEE')],
    title: 'Employee Dashboard',
  },

  { path: '**', redirectTo: 'login' },
];
