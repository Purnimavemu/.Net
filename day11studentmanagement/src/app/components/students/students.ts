import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { StudentCard } from '../student-card/student-card';

@Component({
  selector: 'app-students',
  imports: [RouterLink, StudentCard],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students {
  private readonly route = inject(ActivatedRoute);
  private readonly studentService = inject(StudentService);

  private readonly queryParamMap = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap,
  });

  protected readonly departments = this.studentService.getDepartments();

  protected readonly selectedDepartment = computed(() => {
    const dept = this.queryParamMap().get('department')?.trim();
    return dept ? dept.toUpperCase() : null;
  });

  protected readonly filteredStudents = computed(() =>
    this.studentService.getStudentsByDepartment(this.selectedDepartment()),
  );
}
