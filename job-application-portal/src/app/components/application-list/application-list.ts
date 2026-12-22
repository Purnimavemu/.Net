import { CommonModule } from '@angular/common';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { JOB_ROLES } from '../../models/job-application.model';
import { SkillsFormatPipe } from '../../pipes/skills-format.pipe';
import { ApplicationService } from '../../services/application.service';

@Component({
  selector: 'app-application-list',
  imports: [CommonModule, ReactiveFormsModule, RouterLink, SkillsFormatPipe],
  templateUrl: './application-list.html',
  styleUrl: './application-list.css',
})
export class ApplicationList {
  protected readonly applicationService = inject(ApplicationService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly jobRoles = JOB_ROLES;
  protected readonly searchControl = new FormControl('', { nonNullable: true });
  protected readonly roleFilterControl = new FormControl('All', { nonNullable: true });

  private readonly searchTerm = signal('');
  private readonly selectedRole = signal('All');

  constructor() {
    this.searchControl.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => this.searchTerm.set(value));

    this.roleFilterControl.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => this.selectedRole.set(value));
  }

  protected readonly filteredApplications = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();
    const role = this.selectedRole();

    return this.applicationService.applications().filter((app) => {
      const matchesName =
        !query || app.personalInformation.fullName.toLowerCase().includes(query);
      const matchesRole = role === 'All' || app.professionalInformation.jobRole === role;
      return matchesName && matchesRole;
    });
  });

  protected deleteApplication(id: number): void {
    this.applicationService.deleteApplication(id);
  }
}
