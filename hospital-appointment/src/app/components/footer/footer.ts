import { Component } from '@angular/core';
import { HOSPITAL_INFO } from '../../models/appointment.model';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly hospital = HOSPITAL_INFO;
  protected readonly currentYear = new Date().getFullYear();
}
