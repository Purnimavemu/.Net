import { CommonModule } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {
  protected readonly employeeService = inject(EmployeeService);
  readonly embedded = input<boolean>(false);

  protected showForm = false;
  protected editingId: number | null = null;
  protected formError = '';

  protected formData: Omit<Employee, 'id'> = this.createEmptyEmployee();

  protected openAddForm(): void {
    this.editingId = null;
    this.formError = '';
    this.formData = this.createEmptyEmployee();
    this.showForm = true;
  }

  protected openEditForm(employee: Employee): void {
    this.editingId = employee.id;
    this.formError = '';
    this.formData = {
      name: employee.name,
      email: employee.email,
      department: employee.department,
      designation: employee.designation,
      joinDate: employee.joinDate,
      status: employee.status,
    };
    this.showForm = true;
  }

  protected cancelForm(): void {
    this.showForm = false;
    this.editingId = null;
    this.formError = '';
  }

  protected saveEmployee(): void {
    if (
      !this.formData.name.trim() ||
      !this.formData.email.trim() ||
      !this.formData.department.trim() ||
      !this.formData.designation.trim()
    ) {
      this.formError = 'Please fill in name, email, department, and designation.';
      return;
    }

    const payload: Omit<Employee, 'id'> = {
      name: this.formData.name.trim(),
      email: this.formData.email.trim(),
      department: this.formData.department.trim(),
      designation: this.formData.designation.trim(),
      joinDate: this.formData.joinDate,
      status: this.formData.status,
    };

    if (this.editingId !== null) {
      this.employeeService.updateEmployee({ id: this.editingId, ...payload });
    } else {
      this.employeeService.addEmployee(payload);
    }

    this.cancelForm();
  }

  protected deleteEmployee(id: number): void {
    this.employeeService.deleteEmployee(id);
    if (this.editingId === id) {
      this.cancelForm();
    }
  }

  private createEmptyEmployee(): Omit<Employee, 'id'> {
    return {
      name: '',
      email: '',
      department: '',
      designation: '',
      joinDate: new Date().toISOString().slice(0, 10),
      status: 'Active',
    };
  }
}
