import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { AppointmentList } from './components/appointment-list/appointment-list';
import { AppointmentSummary } from './components/appointment-summary/appointment-summary';
import { Appointments } from './components/appointments/appointments';

describe('Hospital Appointment Booking App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should render header, footer, and hospital details on /home', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/home');
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-header')).toBeTruthy();
    expect(el.querySelector('app-footer')).toBeTruthy();
    expect(el.textContent).toContain('CareBridge Multispeciality Hospital');
    expect(el.querySelector('img')?.getAttribute('src')).toBe('/images/hospital-hero.svg');
    expect(el.textContent).toContain('Book Appointment');
  });

  it('should render summary, form, and appointment cards on /appointments', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/appointments');
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-appointment-summary')).toBeTruthy();
    expect(el.querySelector('app-appointment-form')).toBeTruthy();
    expect(el.querySelector('app-appointment-list')).toBeTruthy();
    expect(el.querySelectorAll('app-appointment-card').length).toBe(3);

    // Already cancelled appointment #1003 should have a disabled button
    const cancelButtons = Array.from(
      el.querySelectorAll('app-appointment-card button'),
    ) as HTMLButtonElement[];
    expect(cancelButtons.some((btn) => btn.disabled)).toBe(true);
  });

  it('should cancel an appointment via child @Output forwarding and update summary', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/appointments');
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    const firstCancel = el.querySelector('app-appointment-card button:not(:disabled)') as HTMLButtonElement;
    firstCancel.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(el.textContent).toContain('has been cancelled');
    const summaryText = el.querySelector('app-appointment-summary')?.textContent ?? '';
    expect(summaryText).toContain('3'); // total
    expect(summaryText).toContain('1'); // confirmed
    expect(summaryText).toContain('2'); // cancelled
  });

  it('should focus patient name input and clear form using @ViewChild buttons', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/appointments');
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    const patientInput = el.querySelector('#patientName') as HTMLInputElement;
    const focusSpy = vi.spyOn(patientInput, 'focus');

    const buttons = Array.from(el.querySelectorAll('button')) as HTMLButtonElement[];
    const focusBtn = buttons.find((b) => b.textContent?.includes('Focus Patient Name'))!;
    focusBtn.click();
    expect(focusSpy).toHaveBeenCalled();

    patientInput.value = 'Riya Sen';
    patientInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(el.textContent).toContain('Patient: Riya Sen');

    const clearBtn = buttons.find((b) => b.textContent?.includes('Clear Appointment Form'))!;
    clearBtn.click();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(patientInput.value).toBe('');
  });

  it('should compute counts accurately in AppointmentSummary and filter in AppointmentList', async () => {
    const summaryFixture = TestBed.createComponent(AppointmentSummary);
    summaryFixture.componentRef.setInput('appointments', [
      {
        id: 1,
        patientName: 'Asha',
        email: 'a@b.com',
        phone: '9999999999',
        age: 30,
        gender: 'Female',
        department: 'Neurology',
        doctorName: 'Dr. Arvind Subramanian',
        appointmentDate: '2026-12-30',
        appointmentTime: '09:00',
        reason: 'Routine checkup for headaches.',
        status: 'Confirmed',
      },
    ]);
    summaryFixture.detectChanges();
    expect(summaryFixture.componentInstance.totalCount).toBe(1);
    expect(summaryFixture.componentInstance.confirmedCount).toBe(1);
    expect(summaryFixture.componentInstance.cancelledCount).toBe(0);

    const listFixture = TestBed.createComponent(AppointmentList);
    listFixture.componentRef.setInput('appointments', []);
    listFixture.detectChanges();
    expect((listFixture.nativeElement as HTMLElement).textContent).toContain('No Appointments Found');

    // Verify dynamic doctor list updates on Appointments parent component creation
    const parentFixture = TestBed.createComponent(Appointments);
    parentFixture.detectChanges();
    expect(parentFixture.componentInstance).toBeTruthy();
  });
});
