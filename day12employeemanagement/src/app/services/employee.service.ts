import { computed, Injectable, signal } from '@angular/core';
import { Employee, EmployeeTask, TaskStatus } from '../models/employee.model';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private readonly employeesSignal = signal<Employee[]>([
    {
      id: 201,
      name: 'Rahul Verma',
      email: 'employee@gmail.com',
      department: 'Engineering',
      designation: 'Software Engineer',
      joinDate: '2024-03-15',
      status: 'Active',
    },
    {
      id: 202,
      name: 'Kavya Nair',
      email: 'kavya.nair@corp-demo.com',
      department: 'Product Design',
      designation: 'UI/UX Designer',
      joinDate: '2023-11-01',
      status: 'Active',
    },
    {
      id: 203,
      name: 'Siddharth Rao',
      email: 'siddharth.rao@corp-demo.com',
      department: 'Engineering',
      designation: 'Backend Developer',
      joinDate: '2022-07-18',
      status: 'Active',
    },
    {
      id: 204,
      name: 'Meghna Joshi',
      email: 'meghna.joshi@corp-demo.com',
      department: 'Quality Assurance',
      designation: 'QA Engineer',
      joinDate: '2024-01-10',
      status: 'On Leave',
    },
    {
      id: 205,
      name: 'Arjun Kulkarni',
      email: 'arjun.kulkarni@corp-demo.com',
      department: 'Human Resources',
      designation: 'HR Specialist',
      joinDate: '2023-05-22',
      status: 'Active',
    },
    {
      id: 206,
      name: 'Neha Sharma',
      email: 'neha.sharma@corp-demo.com',
      department: 'Finance',
      designation: 'Financial Analyst',
      joinDate: '2024-08-05',
      status: 'Active',
    },
  ]);

  private readonly tasksSignal = signal<EmployeeTask[]>([
    {
      id: 1,
      title: 'Implement Role-Based Navigation',
      description: 'Configure Angular route guards for Admin and Employee dashboard routes.',
      dueDate: '2026-12-20',
      priority: 'High',
      status: 'Completed',
    },
    {
      id: 2,
      title: 'Build Employee Directory Filters',
      description: 'Add search and department badges to the admin employee table.',
      dueDate: '2026-12-24',
      priority: 'Medium',
      status: 'In Progress',
    },
    {
      id: 3,
      title: 'Prepare Sprint Demo Slides',
      description: 'Summarize Q4 deliverables and authentication flow for the review meeting.',
      dueDate: '2026-12-28',
      priority: 'Low',
      status: 'Pending',
    },
    {
      id: 4,
      title: 'Write Unit Tests for Auth Guard',
      description: 'Verify unauthenticated and unauthorized redirects work across all protected URLs.',
      dueDate: '2026-12-23',
      priority: 'High',
      status: 'In Progress',
    },
    {
      id: 5,
      title: 'Update Onboarding Checklist',
      description: 'Review developer environment setup steps for new team members.',
      dueDate: '2026-12-18',
      priority: 'Low',
      status: 'Completed',
    },
  ]);

  readonly employees = this.employeesSignal.asReadonly();
  readonly totalEmployees = computed(() => this.employeesSignal().length);
  readonly activeEmployees = computed(
    () => this.employeesSignal().filter((emp) => emp.status === 'Active').length,
  );
  readonly departmentsCount = computed(
    () => new Set(this.employeesSignal().map((emp) => emp.department)).size,
  );

  readonly tasks = this.tasksSignal.asReadonly();

  addEmployee(employee: Omit<Employee, 'id'>): void {
    const nextId =
      this.employeesSignal().reduce((max, emp) => (emp.id > max ? emp.id : max), 200) + 1;
    this.employeesSignal.update((list) => [...list, { id: nextId, ...employee }]);
  }

  updateEmployee(updated: Employee): void {
    this.employeesSignal.update((list) =>
      list.map((emp) => (emp.id === updated.id ? { ...updated } : emp)),
    );
  }

  deleteEmployee(id: number): void {
    this.employeesSignal.update((list) => list.filter((emp) => emp.id !== id));
  }

  updateTaskStatus(taskId: number, status: TaskStatus): void {
    this.tasksSignal.update((list) =>
      list.map((task) => (task.id === taskId ? { ...task, status } : task)),
    );
  }
}
