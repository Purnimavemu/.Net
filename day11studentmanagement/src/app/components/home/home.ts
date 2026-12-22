import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly studentService = inject(StudentService);

  protected readonly totalStudents = this.studentService.getAllStudents().length;
  protected readonly departments = this.studentService.getDepartments();
}
