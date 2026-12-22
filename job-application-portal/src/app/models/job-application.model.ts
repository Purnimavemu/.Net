export type Gender = 'Male' | 'Female' | 'Other';
export type ExperienceType = 'Fresher' | 'Experienced';
export type ProficiencyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface SkillEntry {
  skillName: string;
  proficiency: ProficiencyLevel;
}

export interface ProjectEntry {
  title: string;
  technologies: string;
  description: string;
  githubUrl: string;
}

export interface PersonalInformation {
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  gender: Gender;
  address: string;
  city: string;
  pinCode: string;
}

export interface EducationalInformation {
  qualification: string;
  specialization: string;
  collegeName: string;
  graduationYear: number;
  percentage: number;
}

export interface ProfessionalInformation {
  jobRole: string;
  experienceType: ExperienceType;
  yearsOfExperience: number | null;
  previousCompany: string;
  expectedSalary: number;
  preferredLocation: string;
  noticePeriod: string;
}

export interface JobApplication {
  id: number;
  submittedAt: string;
  personalInformation: PersonalInformation;
  educationalInformation: EducationalInformation;
  professionalInformation: ProfessionalInformation;
  username: string;
  skills: SkillEntry[];
  projects: ProjectEntry[];
}

export interface JobApplicationRawFormValue {
  personalInformation: PersonalInformation;
  educationalInformation: EducationalInformation;
  professionalInformation: ProfessionalInformation;
  accountInformation: {
    username: string;
    password: string;
    confirmPassword: string;
    termsAccepted: boolean;
  };
  skills: SkillEntry[];
  projects: ProjectEntry[];
}

export const QUALIFICATIONS: readonly string[] = [
  'B.Tech',
  'B.E',
  'B.Sc',
  'BCA',
  'MCA',
  'M.Tech',
  'MBA',
];

export const JOB_ROLES: readonly string[] = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Software Tester',
  'Data Analyst',
  'UI/UX Designer',
];

export const PROFICIENCY_LEVELS: readonly ProficiencyLevel[] = [
  'Beginner',
  'Intermediate',
  'Advanced',
];

export const ALLOWED_EMAIL_DOMAINS: readonly string[] = [
  'gmail.com',
  'outlook.com',
  'yahoo.com',
];
