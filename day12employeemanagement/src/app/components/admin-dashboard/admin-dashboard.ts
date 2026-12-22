import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { EmployeeService } from '../../services/employee.service';
import { EmployeeList } from '../employee-list/employee-list';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, RouterLink, EmployeeList],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard {
  protected readonly authService = inject(AuthService);
  protected readonly employeeService = inject(EmployeeService);
}
