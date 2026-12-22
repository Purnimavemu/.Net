export type AppointmentStatus = 'Confirmed' | 'Cancelled';

export interface Appointment {
  id: number;
  patientName: string;
  email: string;
  phone: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  department: string;
  doctorName: string;
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
  status: AppointmentStatus;
}

export interface NewAppointmentData {
  patientName: string;
  email: string;
  phone: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  department: string;
  doctorName: string;
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
}

export const HOSPITAL_INFO = {
  name: 'CareBridge Multispeciality Hospital',
  tagline: 'Compassionate care powered by modern diagnostics and experienced specialists.',
  description:
    'Book outpatient appointments with trusted doctors across General Medicine, Cardiology, Dermatology, Orthopedics, and Neurology — all in one streamlined portal.',
  address: '42 Health Park Avenue, Bengaluru, Karnataka 560001',
  phone: '+91 80 4123 7890',
  email: 'care@carebridge-demo.org',
  emergency: '24/7 Emergency Helpline: 108',
  imageUrl: '/images/hospital-hero.svg',
} as const;

export const DEPARTMENTS: readonly string[] = [
  'General Medicine',
  'Cardiology',
  'Dermatology',
  'Orthopedics',
  'Neurology',
];

export const DOCTORS_BY_DEPARTMENT: Record<string, readonly string[]> = {
  'General Medicine': ['Dr. Suresh Rao', 'Dr. Anjali Menon'],
  Cardiology: ['Dr. Vikram Deshmukh', 'Dr. Kavita Iyer'],
  Dermatology: ['Dr. Nisha Kapoor', 'Dr. Rohan Kulkarni'],
  Orthopedics: ['Dr. Harish Shetty', 'Dr. Priya Nair'],
  Neurology: ['Dr. Arvind Subramanian', 'Dr. Meera Joshi'],
};
