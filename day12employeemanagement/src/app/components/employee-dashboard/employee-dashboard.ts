import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskStatus } from '../../models/employee.model';
import { AuthService } from '../../services/auth.service';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css',
})
export class EmployeeDashboard {
  protected readonly authService = inject(AuthService);
  protected readonly employeeService = inject(EmployeeService);

  protected readonly statuses: readonly TaskStatus[] = ['Pending', 'In Progress', 'Completed'];

  protected onStatusChange(taskId: number, status: TaskStatus): void {
    this.employeeService.updateTaskStatus(taskId, status);
  }
}
