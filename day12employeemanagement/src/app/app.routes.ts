import { Routes } from '@angular/router';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { EmployeeDashboard } from './components/employee-dashboard/employee-dashboard';
import { EmployeeList } from './components/employee-list/employee-list';
import { Login } from './components/login/login';
import { Unauthorized } from './components/unauthorized/unauthorized';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login, title: 'Login | Employee Management' },
  {
    path: 'admin/dashboard',
    component: AdminDashboard,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ADMIN'] },
    title: 'Admin Dashboard | Employee Management',
  },
  {
    path: 'admin/employees',
    component: EmployeeList,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ADMIN'] },
    title: 'Employees | Employee Management',
  },
  {
    path: 'employee/dashboard',
    component: EmployeeDashboard,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['EMPLOYEE'] },
    title: 'Employee Dashboard | Employee Management',
  },
  { path: 'unauthorized', component: Unauthorized, title: 'Unauthorized | Employee Management' },
  { path: '**', redirectTo: 'login' },
];
