import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SkillsFormatPipe } from '../../pipes/skills-format.pipe';
import { ApplicationService } from '../../services/application.service';

@Component({
  selector: 'app-application-details',
  imports: [CommonModule, RouterLink, SkillsFormatPipe],
  templateUrl: './application-details.html',
  styleUrl: './application-details.css',
})
export class ApplicationDetails {
  private readonly route = inject(ActivatedRoute);
  private readonly applicationService = inject(ApplicationService);

  private readonly paramMap = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  protected readonly applicationId = computed(() => Number(this.paramMap().get('id')));

  protected readonly application = computed(() => {
    const id = this.applicationId();
    return Number.isInteger(id) ? this.applicationService.getApplicationById(id) : undefined;
  });
}
