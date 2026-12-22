import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { Appointment, NewAppointmentData } from '../../models/appointment.model';
import { AppointmentForm } from '../appointment-form/appointment-form';
import { AppointmentList } from '../appointment-list/appointment-list';
import { AppointmentSummary } from '../appointment-summary/appointment-summary';

@Component({
  selector: 'app-appointments',
  imports: [CommonModule, AppointmentSummary, AppointmentForm, AppointmentList],
  templateUrl: './appointments.html',
  styleUrl: './appointments.css',
})
export class Appointments {
  @ViewChild(AppointmentForm) private appointmentFormComponent?: AppointmentForm;

  protected statusMessage = '';
  protected nextId = 1004;

  protected appointments: Appointment[] = [
    {
      id: 1001,
      patientName: 'Ananya Verma',
      email: 'ananya.verma@demo.org',
      phone: '9876543210',
      age: 31,
      gender: 'Female',
      department: 'Cardiology',
      doctorName: 'Dr. Vikram Deshmukh',
      appointmentDate: '2026-12-26',
      appointmentTime: '10:30',
      reason: 'Annual cardiac wellness checkup and ECG review.',
      status: 'Confirmed',
    },
    {
      id: 1002,
      patientName: 'Kiran Rao',
      email: 'kiran.rao@demo.org',
      phone: '9123456780',
      age: 45,
      gender: 'Male',
      department: 'Orthopedics',
      doctorName: 'Dr. Harish Shetty',
      appointmentDate: '2026-12-28',
      appointmentTime: '14:15',
      reason: 'Follow-up consultation for right knee discomfort.',
      status: 'Confirmed',
    },
    {
      id: 1003,
      patientName: 'Deepa Nair',
      email: 'deepa.nair@demo.org',
      phone: '9988776655',
      age: 27,
      gender: 'Female',
      department: 'Dermatology',
      doctorName: 'Dr. Nisha Kapoor',
      appointmentDate: '2026-12-24',
      appointmentTime: '11:00',
      reason: 'Skin allergy consultation and patch test follow-up.',
      status: 'Cancelled',
    },
  ];

  protected onAppointmentBooked(data: NewAppointmentData): void {
    const newAppointment: Appointment = {
      id: this.nextId++,
      ...data,
      status: 'Confirmed',
    };
    this.appointments = [newAppointment, ...this.appointments];
    this.statusMessage = `Appointment #${newAppointment.id} booked for ${newAppointment.patientName}.`;
  }

  protected onCancelAppointment(appointmentId: number): void {
    this.appointments = this.appointments.map((item) =>
      item.id === appointmentId ? { ...item, status: 'Cancelled' } : item,
    );
    this.statusMessage = `Appointment #${appointmentId} has been cancelled.`;
  }

  protected clearFormFromParent(): void {
    this.appointmentFormComponent?.resetAppointmentForm();
  }

  protected focusPatientNameFromParent(): void {
    this.appointmentFormComponent?.focusPatientName();
  }

  protected dismissMessage(): void {
    this.statusMessage = '';
  }
}
