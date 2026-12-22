import { Injectable, signal } from '@angular/core';
import { JobApplication, JobApplicationRawFormValue } from '../models/job-application.model';

@Injectable({
  providedIn: 'root',
})
export class ApplicationService {
  private nextId = 5003;

  private readonly applicationsSignal = signal<JobApplication[]>([
    {
      id: 5001,
      submittedAt: '2026-12-20',
      personalInformation: {
        fullName: 'Nikhil Menon',
        email: 'nikhil.menon@gmail.com',
        phone: '9876543210',
        dob: '2001-05-14',
        gender: 'Male',
        address: '14 Indiranagar 2nd Stage',
        city: 'Bengaluru',
        pinCode: '560038',
      },
      educationalInformation: {
        qualification: 'B.Tech',
        specialization: 'Computer Science',
        collegeName: 'Demo Institute of Technology',
        graduationYear: 2023,
        percentage: 86.4,
      },
      professionalInformation: {
        jobRole: 'Full Stack Developer',
        experienceType: 'Experienced',
        yearsOfExperience: 2,
        previousCompany: 'Skyline Software Demo',
        expectedSalary: 65000,
        preferredLocation: 'Bengaluru',
        noticePeriod: '30 Days',
      },
      username: 'nikhil_dev',
      skills: [
        { skillName: 'Angular', proficiency: 'Advanced' },
        { skillName: 'TypeScript', proficiency: 'Advanced' },
        { skillName: 'SQL', proficiency: 'Intermediate' },
      ],
      projects: [
        {
          title: 'Campus Placement Tracker',
          technologies: 'Angular, ASP.NET Core, PostgreSQL',
          description:
            'Built a responsive portal for students to track interview rounds, resumes, and application statuses.',
          githubUrl: 'https://github.com/example/placement-tracker',
        },
      ],
    },
    {
      id: 5002,
      submittedAt: '2026-12-21',
      personalInformation: {
        fullName: 'Divya Krishnan',
        email: 'divya.k@outlook.com',
        phone: '9123456789',
        dob: '2003-09-22',
        gender: 'Female',
        address: '27 Anna Nagar West Extension',
        city: 'Chennai',
        pinCode: '600101',
      },
      educationalInformation: {
        qualification: 'MCA',
        specialization: 'Software Engineering',
        collegeName: 'South Coast University (Demo)',
        graduationYear: 2026,
        percentage: 89.2,
      },
      professionalInformation: {
        jobRole: 'Frontend Developer',
        experienceType: 'Fresher',
        yearsOfExperience: null,
        previousCompany: '',
        expectedSalary: 40000,
        preferredLocation: 'Chennai',
        noticePeriod: '',
      },
      username: 'divya_ui',
      skills: [
        { skillName: 'HTML & CSS', proficiency: 'Advanced' },
        { skillName: 'Angular', proficiency: 'Intermediate' },
      ],
      projects: [],
    },
  ]);

  readonly applications = this.applicationsSignal.asReadonly();

  addApplication(rawValue: JobApplicationRawFormValue): JobApplication {
    // Explicitly exclude password, confirmPassword, and termsAccepted from stored data
    const record: JobApplication = {
      id: this.nextId++,
      submittedAt: new Date().toISOString().slice(0, 10),
      personalInformation: { ...rawValue.personalInformation },
      educationalInformation: {
        ...rawValue.educationalInformation,
        graduationYear: Number(rawValue.educationalInformation.graduationYear),
        percentage: Number(rawValue.educationalInformation.percentage),
      },
      professionalInformation: {
        ...rawValue.professionalInformation,
        yearsOfExperience:
          rawValue.professionalInformation.experienceType === 'Experienced'
            ? Number(rawValue.professionalInformation.yearsOfExperience)
            : null,
        previousCompany:
          rawValue.professionalInformation.experienceType === 'Experienced'
            ? rawValue.professionalInformation.previousCompany
            : '',
        noticePeriod:
          rawValue.professionalInformation.experienceType === 'Experienced'
            ? rawValue.professionalInformation.noticePeriod
            : '',
        expectedSalary: Number(rawValue.professionalInformation.expectedSalary),
      },
      username: rawValue.accountInformation.username,
      skills: rawValue.skills.map((skill) => ({ ...skill })),
      projects: rawValue.projects.map((project) => ({ ...project })),
    };

    this.applicationsSignal.update((list) => [record, ...list]);
    return record;
  }

  getAllApplications(): JobApplication[] {
    return this.applicationsSignal();
  }

  getApplicationById(id: number): JobApplication | undefined {
    return this.applicationsSignal().find((item) => item.id === id);
  }

  deleteApplication(id: number): void {
    this.applicationsSignal.update((list) => list.filter((item) => item.id !== id));
  }
}
