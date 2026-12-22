import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DEPARTMENTS, HOSPITAL_INFO } from '../../models/appointment.model';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly hospital = HOSPITAL_INFO;
  protected readonly departments = DEPARTMENTS;
}
