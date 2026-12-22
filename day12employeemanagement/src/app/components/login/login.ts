import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected email = '';
  protected password = '';
  protected errorMessage = '';

  protected onSubmit(): void {
    this.errorMessage = '';

    const result = this.authService.login(this.email, this.password);
    if (!result.success || !result.user) {
      this.errorMessage = result.error ?? 'Invalid login credentials.';
      return;
    }

    if (result.user.role === 'ADMIN') {
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.router.navigate(['/employee/dashboard']);
    }
  }

  protected fillCredentials(role: 'ADMIN' | 'EMPLOYEE'): void {
    this.errorMessage = '';
    if (role === 'ADMIN') {
      this.email = 'admin@gmail.com';
      this.password = 'Admin@123';
    } else {
      this.email = 'employee@gmail.com';
      this.password = 'Employee@123';
    }
  }
}
