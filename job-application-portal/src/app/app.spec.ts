import { TestBed } from '@angular/core/testing';
import { FormControl, FormGroup } from '@angular/forms';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { ALLOWED_EMAIL_DOMAINS } from './models/job-application.model';
import { ApplicationService } from './services/application.service';
import { emailDomainValidator } from './validators/email-domain.validator';
import { githubUrlValidator } from './validators/form-helpers.validator';
import { minimumAgeValidator } from './validators/minimum-age.validator';
import { nameValidator } from './validators/name.validator';
import { passwordMatchValidator } from './validators/password-match.validator';
import { passwordStrengthValidator } from './validators/password-strength.validator';
import { usernameValidator } from './validators/username.validator';

describe('Job Application Portal App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should render header, footer, and welcome page on /home', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/home');
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-header')).toBeTruthy();
    expect(el.querySelector('app-footer')).toBeTruthy();
    expect(el.textContent).toContain('Welcome to the Online Job Application Portal');
  });

  it('should load sample data with setValue, update city with patchValue, and submit without storing password', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    const service = TestBed.inject(ApplicationService);
    const initialCount = service.getAllApplications().length;

    await router.navigateByUrl('/apply');
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(el.querySelectorAll('button')) as HTMLButtonElement[];
    buttons.find((b) => b.textContent?.includes('Load Sample'))!.click();
    fixture.detectChanges();

    buttons.find((b) => b.textContent?.includes('Update City'))!.click();
    fixture.detectChanges();

    const cityInput = el.querySelector('#city') as HTMLInputElement;
    expect(cityInput.value).toBe('Hyderabad');

    const submitBtn = buttons.find((b) => b.textContent?.includes('Submit Application'))!;
    expect(submitBtn.disabled).toBe(false);
    submitBtn.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(service.getAllApplications().length).toBe(initialCount + 1);
    const latest = service.getAllApplications()[0];
    expect(latest.personalInformation.fullName).toBe('Aarav Kulkarni');
    expect('password' in latest).toBe(false);
    expect('confirmPassword' in latest).toBe(false);
  });

  it('should render applications list and applicant details without passwords', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    const el = fixture.nativeElement as HTMLElement;

    await router.navigateByUrl('/applications');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(el.textContent).toContain('Nikhil Menon');
    expect(el.textContent).toContain('Divya Krishnan');

    await router.navigateByUrl('/applications/5001');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(el.textContent).toContain('NIKHIL MENON');
    expect(el.textContent).toContain('Campus Placement Tracker');
  });
});

describe('Custom Validators', () => {
  it('nameValidator allows only letters and spaces', () => {
    expect(nameValidator(new FormControl('Aarav Sharma'))).toBeNull();
    expect(nameValidator(new FormControl('   '))).toEqual({ invalidName: true });
    expect(nameValidator(new FormControl('Aarav123'))).toEqual({ invalidName: true });
    expect(nameValidator(new FormControl('Aarav@Sharma'))).toEqual({ invalidName: true });
  });

  it('emailDomainValidator checks allowed domains', () => {
    const validator = emailDomainValidator(ALLOWED_EMAIL_DOMAINS);
    expect(validator(new FormControl('applicant@gmail.com'))).toBeNull();
    expect(validator(new FormControl('applicant@outlook.com'))).toBeNull();
    expect(validator(new FormControl('applicant@yahoo.com'))).toBeNull();
    expect(validator(new FormControl('applicant@example.com'))).toHaveProperty('invalidDomain');
  });

  it('passwordStrengthValidator checks all rules individually', () => {
    expect(passwordStrengthValidator(new FormControl('Job@123'))).toBeNull();
    expect(passwordStrengthValidator(new FormControl('job123'))).toHaveProperty('missingUpper');
    expect(passwordStrengthValidator(new FormControl('JOB@123'))).toHaveProperty('missingLower');
    expect(passwordStrengthValidator(new FormControl('Job@abc'))).toHaveProperty('missingNumber');
    expect(passwordStrengthValidator(new FormControl('Job123'))).toHaveProperty('missingSpecial');
    expect(passwordStrengthValidator(new FormControl('Job @123'))).toHaveProperty('hasWhitespace');
  });

  it('passwordMatchValidator validates matching passwords on FormGroup', () => {
    const sameGroup = new FormGroup(
      { password: new FormControl('Job@123'), confirmPassword: new FormControl('Job@123') },
      { validators: passwordMatchValidator },
    );
    expect(sameGroup.errors).toBeNull();

    const diffGroup = new FormGroup(
      { password: new FormControl('Job@123'), confirmPassword: new FormControl('Other@1') },
      { validators: passwordMatchValidator },
    );
    expect(diffGroup.errors).toEqual({ passwordMismatch: true });
  });

  it('minimumAgeValidator rejects underage and future dates', () => {
    const validator = minimumAgeValidator(18);
    expect(validator(new FormControl('2000-01-01'))).toBeNull();
    expect(validator(new FormControl('2020-01-01'))).toHaveProperty('minimumAge');
    expect(validator(new FormControl('2099-01-01'))).toEqual({ futureDate: true });
  });

  it('usernameValidator enforces leading letter and allowed characters', () => {
    expect(usernameValidator(new FormControl('developer_01'))).toBeNull();
    expect(usernameValidator(new FormControl('john123'))).toBeNull();
    expect(usernameValidator(new FormControl('123john'))).toEqual({ invalidUsername: true });
    expect(usernameValidator(new FormControl('john doe'))).toEqual({ invalidUsername: true });
  });

  it('githubUrlValidator accepts blank or valid GitHub URLs only', () => {
    expect(githubUrlValidator(new FormControl(''))).toBeNull();
    expect(githubUrlValidator(new FormControl('https://github.com/user/repo'))).toBeNull();
    expect(githubUrlValidator(new FormControl('https://example.com/repo'))).toEqual({
      invalidGithubUrl: true,
    });
  });
});
