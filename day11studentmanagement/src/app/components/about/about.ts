import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  protected readonly highlights = [
    {
      title: 'Academic Excellence',
      description:
        'Offering undergraduate engineering programs with hands-on laboratory learning and project-based curricula.',
    },
    {
      title: 'Multidisciplinary Departments',
      description:
        'Dedicated faculties across Computer Science, Electronics, Information Technology, Mechanical, and Electrical Engineering.',
    },
    {
      title: 'Student-Centered Campus',
      description:
        'Active technical clubs, faculty mentorship, coding societies, and collaborative innovation spaces.',
    },
  ];
}
