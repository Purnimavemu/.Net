import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  EventEmitter,
  Output,
  ViewChild,
} from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import {
  DEPARTMENTS,
  DOCTORS_BY_DEPARTMENT,
  NewAppointmentData,
} from '../../models/appointment.model';

interface AppointmentFormModel {
  patientName: string;
  email: string;
  phone: string;
  age: number | null;
  gender: 'Male' | 'Female' | 'Other' | '';
  department: string;
  doctorName: string;
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
  termsAccepted: boolean;
}

@Component({
  selector: 'app-appointment-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './appointment-form.html',
  styleUrl: './appointment-form.css',
})
export class AppointmentForm {
  @Output() appointmentBooked = new EventEmitter<NewAppointmentData>();

  @ViewChild('appointmentForm') private formRef?: NgForm;
  @ViewChild('patientNameInput') private patientNameInput?: ElementRef<HTMLInputElement>;

  protected readonly departments = DEPARTMENTS;
  protected readonly todayDate = this.getTodayDateString();
  protected availableDoctors: readonly string[] = [];

  protected model: AppointmentFormModel = this.createInitialModel();

  protected onDepartmentChange(department: string): void {
    this.availableDoctors = department ? (DOCTORS_BY_DEPARTMENT[department] ?? []) : [];
    if (!this.availableDoctors.includes(this.model.doctorName)) {
      this.model.doctorName = '';
    }
  }

  protected isPastDate(): boolean {
    return Boolean(this.model.appointmentDate && this.model.appointmentDate < this.todayDate);
  }

  protected onSubmit(form: NgForm): void {
    if (form.invalid || this.isPastDate() || this.model.age === null || !this.model.gender) {
      Object.values(form.controls).forEach((control) => control.markAsTouched());
      return;
    }

    this.appointmentBooked.emit({
      patientName: this.model.patientName.trim(),
      email: this.model.email.trim(),
      phone: this.model.phone.trim(),
      age: Number(this.model.age),
      gender: this.model.gender,
      department: this.model.department,
      doctorName: this.model.doctorName,
      appointmentDate: this.model.appointmentDate,
      appointmentTime: this.model.appointmentTime,
      reason: this.model.reason.trim(),
    });

    this.resetAppointmentForm();
  }

  public resetAppointmentForm(): void {
    this.model = this.createInitialModel();
    this.availableDoctors = [];
    this.formRef?.resetForm(this.model);
  }

  public focusPatientName(): void {
    this.patientNameInput?.nativeElement.focus();
  }

  private createInitialModel(): AppointmentFormModel {
    return {
      patientName: '',
      email: '',
      phone: '',
      age: null,
      gender: '',
      department: '',
      doctorName: '',
      appointmentDate: '',
      appointmentTime: '',
      reason: '',
      termsAccepted: false,
    };
  }

  private getTodayDateString(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
