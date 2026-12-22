import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { AuthService } from './services/auth.service';
import { EmployeeService } from './services/employee.service';

describe('Role-Based Employee Management App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should redirect unauthenticated users from protected routes to /login', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/admin/dashboard');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(router.url).toContain('/login');

    await router.navigateByUrl('/employee/dashboard');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(router.url).toContain('/login');
  });

  it('should reject invalid credentials and keep user logged out', () => {
    const authService = TestBed.inject(AuthService);
    const result = authService.login('wrong@gmail.com', 'badpass');
    expect(result.success).toBe(false);
    expect(authService.isAuthenticated()).toBe(false);
    expect(localStorage.getItem('employee_mgmt_auth_user')).toBeNull();
  });

  it('should authenticate ADMIN, store role in localStorage, and allow admin routes', async () => {
    const fixture = TestBed.createComponent(App);
    const authService = TestBed.inject(AuthService);
    const router = TestBed.inject(Router);

    const result = authService.login('admin@gmail.com', 'Admin@123');
    expect(result.success).toBe(true);
    expect(localStorage.getItem('employee_mgmt_auth_user')).toContain('ADMIN');

    await router.navigateByUrl('/admin/dashboard');
    fixture.detectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(router.url).toBe('/admin/dashboard');
    expect(el.textContent).toContain('Welcome, Anita Deshmukh');
    expect(el.querySelectorAll('tbody tr').length).toBeGreaterThanOrEqual(5);

    // Admin cannot access employee-only dashboard
    await router.navigateByUrl('/employee/dashboard');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(router.url).toBe('/unauthorized');
  });

  it('should authenticate EMPLOYEE, show tasks with ngSwitch statuses, and block admin routes', async () => {
    const fixture = TestBed.createComponent(App);
    const authService = TestBed.inject(AuthService);
    const router = TestBed.inject(Router);

    const result = authService.login('employee@gmail.com', 'Employee@123');
    expect(result.success).toBe(true);
    expect(localStorage.getItem('employee_mgmt_auth_user')).toContain('EMPLOYEE');

    await router.navigateByUrl('/employee/dashboard');
    fixture.detectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(router.url).toBe('/employee/dashboard');
    expect(el.textContent).toContain('Rahul Verma');
    expect(el.textContent).toContain('Pending');
    expect(el.textContent).toContain('In Progress');
    expect(el.textContent).toContain('Completed');

    // Employee cannot access admin routes
    await router.navigateByUrl('/admin/employees');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(router.url).toBe('/unauthorized');
  });

  it('should clear localStorage on logout and prevent protected route access', async () => {
    const fixture = TestBed.createComponent(App);
    const authService = TestBed.inject(AuthService);
    const router = TestBed.inject(Router);

    authService.login('admin@gmail.com', 'Admin@123');
    authService.logout();

    expect(authService.isAuthenticated()).toBe(false);
    expect(localStorage.getItem('employee_mgmt_auth_user')).toBeNull();

    await router.navigateByUrl('/admin/dashboard');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(router.url).toContain('/login');
  });

  it('should support adding, updating, and deleting employees in EmployeeService', () => {
    const service = TestBed.inject(EmployeeService);
    const initialCount = service.totalEmployees();

    service.addEmployee({
      name: 'Test User',
      email: 'test.user@corp-demo.com',
      department: 'Engineering',
      designation: 'Intern',
      joinDate: '2026-12-01',
      status: 'Active',
    });
    expect(service.totalEmployees()).toBe(initialCount + 1);

    const added = service.employees().find((e) => e.email === 'test.user@corp-demo.com')!;
    service.updateEmployee({ ...added, designation: 'Junior Developer' });
    expect(service.employees().find((e) => e.id === added.id)?.designation).toBe('Junior Developer');

    service.deleteEmployee(added.id);
    expect(service.totalEmployees()).toBe(initialCount);
  });
});
