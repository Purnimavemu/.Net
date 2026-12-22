import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  ALLOWED_EMAIL_DOMAINS,
  JOB_ROLES,
  JobApplicationRawFormValue,
  PROFICIENCY_LEVELS,
  QUALIFICATIONS,
} from '../../models/job-application.model';
import { ApplicationService } from '../../services/application.service';
import { emailDomainValidator } from '../../validators/email-domain.validator';
import {
  githubUrlValidator,
  maxYearValidator,
  noDuplicateSkillsValidator,
} from '../../validators/form-helpers.validator';
import { minimumAgeValidator } from '../../validators/minimum-age.validator';
import { nameValidator } from '../../validators/name.validator';
import { passwordMatchValidator } from '../../validators/password-match.validator';
import { passwordStrengthValidator } from '../../validators/password-strength.validator';
import { usernameValidator } from '../../validators/username.validator';

@Component({
  selector: 'app-job-application-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './job-application-form.html',
  styleUrl: './job-application-form.css',
})
export class JobApplicationForm implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly applicationService = inject(ApplicationService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly qualifications = QUALIFICATIONS;
  protected readonly jobRoles = JOB_ROLES;
  protected readonly proficiencyLevels = PROFICIENCY_LEVELS;
  protected readonly allowedDomains = ALLOWED_EMAIL_DOMAINS;
  protected readonly currentYear = new Date().getFullYear();
  protected readonly maxSkills = 10;

  protected readonly submittedId = signal<number | null>(null);
  protected readonly infoMessage = signal<string>('');

  protected readonly applicationForm: FormGroup = this.fb.group({
    personalInformation: this.fb.group({
      fullName: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(60),
        nameValidator,
      ]),
      email: [
        '',
        [Validators.required, Validators.email, emailDomainValidator(ALLOWED_EMAIL_DOMAINS)],
      ],
      phone: [
        '',
        [Validators.required, Validators.pattern(/^[0-9]{10}$/), Validators.maxLength(10)],
      ],
      dob: ['', [Validators.required, minimumAgeValidator(18)]],
      gender: ['', [Validators.required]],
      address: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
      city: ['', [Validators.required]],
      pinCode: [
        '',
        [Validators.required, Validators.pattern(/^[0-9]{6}$/), Validators.maxLength(6)],
      ],
    }),
    educationalInformation: this.fb.group({
      qualification: ['', [Validators.required]],
      specialization: ['', [Validators.required]],
      collegeName: ['', [Validators.required]],
      graduationYear: [
        null,
        [Validators.required, Validators.min(1980), maxYearValidator(this.currentYear)],
      ],
      percentage: [null, [Validators.required, Validators.min(0), Validators.max(100)]],
    }),
    professionalInformation: this.fb.group({
      jobRole: ['', [Validators.required]],
      experienceType: ['Fresher', [Validators.required]],
      yearsOfExperience: [null],
      previousCompany: [''],
      expectedSalary: [null, [Validators.required, Validators.min(15000)]],
      preferredLocation: ['', [Validators.required]],
      noticePeriod: [''],
    }),
    accountInformation: this.fb.group(
      {
        username: [
          '',
          [
            Validators.required,
            Validators.minLength(5),
            Validators.maxLength(30),
            usernameValidator,
          ],
        ],
        password: ['', [Validators.required, Validators.minLength(6), passwordStrengthValidator]],
        confirmPassword: ['', [Validators.required]],
        termsAccepted: [false, [Validators.requiredTrue]],
      },
      { validators: passwordMatchValidator },
    ),
    skills: this.fb.array([this.createSkillGroup()], [noDuplicateSkillsValidator]),
    projects: this.fb.array([]),
  });

  ngOnInit(): void {
    const expTypeControl = this.professionalInfo.get('experienceType');
    this.updateExperienceValidators(expTypeControl?.value ?? 'Fresher');

    expTypeControl?.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((type) => this.updateExperienceValidators(type));
  }

  get personalInfo(): FormGroup {
    return this.applicationForm.get('personalInformation') as FormGroup;
  }

  get educationalInfo(): FormGroup {
    return this.applicationForm.get('educationalInformation') as FormGroup;
  }

  get professionalInfo(): FormGroup {
    return this.applicationForm.get('professionalInformation') as FormGroup;
  }

  get accountInfo(): FormGroup {
    return this.applicationForm.get('accountInformation') as FormGroup;
  }

  get skillsArray(): FormArray {
    return this.applicationForm.get('skills') as FormArray;
  }

  get projectsArray(): FormArray {
    return this.applicationForm.get('projects') as FormArray;
  }

  get isExperienced(): boolean {
    return this.professionalInfo.get('experienceType')?.value === 'Experienced';
  }

  protected getControlClasses(control: AbstractControl | null): Record<string, boolean> {
    if (!control) {
      return {};
    }
    const interacted = control.touched || control.dirty;
    return {
      'is-invalid': interacted && control.invalid,
      'is-valid': interacted && control.valid,
    };
  }

  protected showError(control: AbstractControl | null): boolean {
    return Boolean(control && control.invalid && (control.touched || control.dirty));
  }

  protected addSkill(): void {
    if (this.skillsArray.length >= this.maxSkills) {
      return;
    }
    this.skillsArray.push(this.createSkillGroup());
  }

  protected removeSkill(index: number): void {
    if (this.skillsArray.length <= 1) {
      return;
    }
    this.skillsArray.removeAt(index);
    this.skillsArray.updateValueAndValidity();
  }

  protected addProject(): void {
    this.projectsArray.push(this.createProjectGroup());
  }

  protected removeProject(index: number): void {
    this.projectsArray.removeAt(index);
  }

  protected populateSampleApplication(): void {
    this.skillsArray.clear();
    this.skillsArray.push(this.createSkillGroup('Angular', 'Advanced'));
    this.skillsArray.push(this.createSkillGroup('TypeScript', 'Intermediate'));

    this.projectsArray.clear();
    this.projectsArray.push(
      this.createProjectGroup(
        'Student Career Portal',
        'Angular, TypeScript, Bootstrap',
        'Developed a responsive multi-page portal with routing, validation, and dynamic filtering.',
        'https://github.com/example/student-career-portal',
      ),
    );

    this.applicationForm.setValue({
      personalInformation: {
        fullName: 'Aarav Kulkarni',
        email: 'aarav.k@gmail.com',
        phone: '9876501234',
        dob: '2000-04-12',
        gender: 'Male',
        address: '88 MG Road Residency Layout',
        city: 'Bengaluru',
        pinCode: '560001',
      },
      educationalInformation: {
        qualification: 'B.Tech',
        specialization: 'Computer Science',
        collegeName: 'Demo Engineering College',
        graduationYear: 2022,
        percentage: 84.5,
      },
      professionalInformation: {
        jobRole: 'Full Stack Developer',
        experienceType: 'Experienced',
        yearsOfExperience: 2,
        previousCompany: 'NovaTech Systems Demo',
        expectedSalary: 70000,
        preferredLocation: 'Bengaluru',
        noticePeriod: '30 Days',
      },
      accountInformation: {
        username: 'aarav_dev',
        password: 'Job@123',
        confirmPassword: 'Job@123',
        termsAccepted: true,
      },
      skills: [
        { skillName: 'Angular', proficiency: 'Advanced' },
        { skillName: 'TypeScript', proficiency: 'Intermediate' },
      ],
      projects: [
        {
          title: 'Student Career Portal',
          technologies: 'Angular, TypeScript, Bootstrap',
          description:
            'Developed a responsive multi-page portal with routing, validation, and dynamic filtering.',
          githubUrl: 'https://github.com/example/student-career-portal',
        },
      ],
    });

    this.infoMessage.set('Sample application populated using setValue().');
    this.submittedId.set(null);
  }

  protected patchPersonalDetails(): void {
    this.applicationForm.patchValue({
      personalInformation: {
        city: 'Hyderabad',
        pinCode: '500081',
      },
    });
    this.infoMessage.set('City and PIN code updated using patchValue().');
  }

  protected clearForm(): void {
    this.skillsArray.clear();
    this.skillsArray.push(this.createSkillGroup());
    this.projectsArray.clear();

    this.applicationForm.reset({
      personalInformation: {
        fullName: '',
        email: '',
        phone: '',
        dob: '',
        gender: '',
        address: '',
        city: '',
        pinCode: '',
      },
      educationalInformation: {
        qualification: '',
        specialization: '',
        collegeName: '',
        graduationYear: null,
        percentage: null,
      },
      professionalInformation: {
        jobRole: '',
        experienceType: 'Fresher',
        yearsOfExperience: null,
        previousCompany: '',
        expectedSalary: null,
        preferredLocation: '',
        noticePeriod: '',
      },
      accountInformation: {
        username: '',
        password: '',
        confirmPassword: '',
        termsAccepted: false,
      },
      skills: [{ skillName: '', proficiency: 'Intermediate' }],
      projects: [],
    });

    this.submittedId.set(null);
    this.infoMessage.set('Form cleared using reset().');
  }

  protected onSubmit(): void {
    if (this.applicationForm.invalid) {
      this.applicationForm.markAllAsTouched();
      this.infoMessage.set('Please fix all highlighted validation errors before submitting.');
      return;
    }

    const rawValue = this.applicationForm.getRawValue() as JobApplicationRawFormValue;
    const saved = this.applicationService.addApplication(rawValue);
    this.clearForm();
    this.submittedId.set(saved.id);
    this.infoMessage.set('');
  }

  protected getMaskedPreview(): unknown {
    const raw = this.applicationForm.getRawValue() as JobApplicationRawFormValue;
    return {
      ...raw,
      accountInformation: {
        ...raw.accountInformation,
        password: raw.accountInformation.password ? '******' : '',
        confirmPassword: raw.accountInformation.confirmPassword ? '******' : '',
      },
    };
  }

  private updateExperienceValidators(type: string): void {
    const yearsCtrl = this.professionalInfo.get('yearsOfExperience');
    const companyCtrl = this.professionalInfo.get('previousCompany');
    const noticeCtrl = this.professionalInfo.get('noticePeriod');

    if (type === 'Experienced') {
      yearsCtrl?.setValidators([Validators.required, Validators.min(1)]);
      companyCtrl?.setValidators([Validators.required]);
      noticeCtrl?.setValidators([Validators.required]);
    } else {
      yearsCtrl?.clearValidators();
      companyCtrl?.clearValidators();
      noticeCtrl?.clearValidators();
      yearsCtrl?.setValue(null, { emitEvent: false });
      companyCtrl?.setValue('', { emitEvent: false });
      noticeCtrl?.setValue('', { emitEvent: false });
    }

    yearsCtrl?.updateValueAndValidity();
    companyCtrl?.updateValueAndValidity();
    noticeCtrl?.updateValueAndValidity();
  }

  private createSkillGroup(skillName = '', proficiency = 'Intermediate'): FormGroup {
    return this.fb.group({
      skillName: [skillName, [Validators.required]],
      proficiency: [proficiency, [Validators.required]],
    });
  }

  private createProjectGroup(
    title = '',
    technologies = '',
    description = '',
    githubUrl = '',
  ): FormGroup {
    return this.fb.group({
      title: [title, [Validators.required]],
      technologies: [technologies, [Validators.required]],
      description: [description, [Validators.required, Validators.minLength(20)]],
      githubUrl: [githubUrl, [githubUrlValidator]],
    });
  }
}
