import { Component, Input } from '@angular/core';
import { Appointment } from '../../models/appointment.model';

@Component({
  selector: 'app-appointment-summary',
  imports: [],
  templateUrl: './appointment-summary.html',
  styleUrl: './appointment-summary.css',
})
export class AppointmentSummary {
  @Input() appointments: Appointment[] = [];

  get totalCount(): number {
    return this.appointments.length;
  }

  get confirmedCount(): number {
    return this.appointments.filter((item) => item.status === 'Confirmed').length;
  }

  get cancelledCount(): number {
    return this.appointments.filter((item) => item.status === 'Cancelled').length;
  }
}
