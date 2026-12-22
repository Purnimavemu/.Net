import { computed, Injectable, signal } from '@angular/core';
import { AuthUser, UserRole } from '../models/employee.model';

interface DemoAccount {
  email: string;
  password: string;
  user: AuthUser;
}

const STORAGE_KEY = 'employee_mgmt_auth_user';

const DEMO_ACCOUNTS: readonly DemoAccount[] = [
  {
    email: 'admin@gmail.com',
    password: 'Admin@123',
    user: {
      id: 1,
      name: 'Anita Deshmukh',
      email: 'admin@gmail.com',
      role: 'ADMIN',
      department: 'Administration',
      designation: 'HR & Operations Admin',
    },
  },
  {
    email: 'employee@gmail.com',
    password: 'Employee@123',
    user: {
      id: 201,
      name: 'Rahul Verma',
      email: 'employee@gmail.com',
      role: 'EMPLOYEE',
      department: 'Engineering',
      designation: 'Software Engineer',
    },
  },
];

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly currentUserSignal = signal<AuthUser | null>(this.loadStoredUser());

  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly isAuthenticated = computed(() => this.currentUserSignal() !== null);
  readonly userRole = computed<UserRole | null>(() => this.currentUserSignal()?.role ?? null);

  login(email: string, password: string): { success: boolean; user?: AuthUser; error?: string } {
    const normalizedEmail = email.trim().toLowerCase();
    const account = DEMO_ACCOUNTS.find(
      (item) => item.email.toLowerCase() === normalizedEmail && item.password === password,
    );

    if (!account) {
      return {
        success: false,
        error: 'Invalid email or password. Please use the demo credentials below.',
      };
    }

    this.currentUserSignal.set(account.user);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(account.user));
    return { success: true, user: account.user };
  }

  logout(): void {
    this.currentUserSignal.set(null);
    localStorage.removeItem(STORAGE_KEY);
  }

  hasRole(allowedRoles: readonly UserRole[]): boolean {
    const role = this.userRole();
    return role !== null && allowedRoles.includes(role);
  }

  private loadStoredUser(): AuthUser | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return null;
      }
      const parsed = JSON.parse(raw) as Partial<AuthUser>;
      if (
        typeof parsed.email === 'string' &&
        (parsed.role === 'ADMIN' || parsed.role === 'EMPLOYEE') &&
        typeof parsed.name === 'string'
      ) {
        return parsed as AuthUser;
      }
      return null;
    } catch {
      return null;
    }
  }
}
