import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Appointment, DEPARTMENTS } from '../../models/appointment.model';
import { AppointmentCard } from '../appointment-card/appointment-card';

@Component({
  selector: 'app-appointment-list',
  imports: [CommonModule, FormsModule, AppointmentCard],
  templateUrl: './appointment-list.html',
  styleUrl: './appointment-list.css',
})
export class AppointmentList {
  @Input() appointments: Appointment[] = [];
  @Output() cancelAppointment = new EventEmitter<number>();

  protected readonly departments = DEPARTMENTS;
  protected searchTerm = '';
  protected selectedDepartment = 'All';

  protected get filteredAppointments(): Appointment[] {
    const query = this.searchTerm.trim().toLowerCase();
    return this.appointments.filter((item) => {
      const matchesName = !query || item.patientName.toLowerCase().includes(query);
      const matchesDept =
        this.selectedDepartment === 'All' || item.department === this.selectedDepartment;
      return matchesName && matchesDept;
    });
  }

  protected onCancelRequested(appointmentId: number): void {
    this.cancelAppointment.emit(appointmentId);
  }
}
