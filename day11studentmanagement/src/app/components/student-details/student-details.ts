import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-details',
  imports: [RouterLink],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css',
})
export class StudentDetails {
  private readonly route = inject(ActivatedRoute);
  private readonly studentService = inject(StudentService);

  private readonly paramMap = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  protected readonly paramLabel = computed(() => this.paramMap().get('id') ?? 'unknown');

  protected readonly studentId = computed(() => {
    const rawId = this.paramMap().get('id');
    return rawId ? Number(rawId) : NaN;
  });

  protected readonly student = computed(() => {
    const id = this.studentId();
    return Number.isInteger(id) ? this.studentService.getStudentById(id) : undefined;
  });
}
