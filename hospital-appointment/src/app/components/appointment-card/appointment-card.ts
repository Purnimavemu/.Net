import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Appointment } from '../../models/appointment.model';

@Component({
  selector: 'app-appointment-card',
  imports: [CommonModule],
  templateUrl: './appointment-card.html',
  styleUrl: './appointment-card.css',
})
export class AppointmentCard {
  @Input({ required: true }) appointment!: Appointment;
  @Output() cancelAppointment = new EventEmitter<number>();

  protected onCancel(): void {
    this.cancelAppointment.emit(this.appointment.id);
  }
}
