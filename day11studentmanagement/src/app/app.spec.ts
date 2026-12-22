import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { StudentCard } from './components/student-card/student-card';
import { StudentService } from './services/student.service';

describe('Student Management App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should render header and footer persistently across routes', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/home');
    fixture.detectChanges();
    await fixture.whenStable();

    let el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-header')).toBeTruthy();
    expect(el.querySelector('app-footer')).toBeTruthy();
    expect(el.querySelector('h1')?.textContent).toContain('Welcome to the Student Management Portal');

    await router.navigateByUrl('/about');
    fixture.detectChanges();
    await fixture.whenStable();

    el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-header')).toBeTruthy();
    expect(el.querySelector('app-footer')).toBeTruthy();
    expect(el.querySelector('h1')?.textContent).toContain('About Nova Institute of Technology');
  });

  it('should display at least 6 student cards on /students', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/students');
    fixture.detectChanges();
    await fixture.whenStable();

    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('app-student-card');
    expect(cards.length).toBeGreaterThanOrEqual(6);
  });

  it('should filter students by department query parameter', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    const el = fixture.nativeElement as HTMLElement;

    await router.navigateByUrl('/students?department=CSE');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(el.querySelector('h1')?.textContent).toContain('CSE Department Students');
    expect(el.querySelectorAll('app-student-card').length).toBe(2);

    await router.navigateByUrl('/students?department=ECE');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(el.querySelector('h1')?.textContent).toContain('ECE Department Students');
    expect(el.querySelectorAll('app-student-card').length).toBe(2);

    await router.navigateByUrl('/students?department=IT');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(el.querySelector('h1')?.textContent).toContain('IT Department Students');
    expect(el.querySelectorAll('app-student-card').length).toBe(2);
  });

  it('should show student details for dynamic routes /students/101 and /students/102', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    const el = fixture.nativeElement as HTMLElement;

    await router.navigateByUrl('/students/101');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(el.querySelector('h1')?.textContent).toContain('Aarav Sharma');
    expect(el.textContent).toContain('CSE2024001');

    await router.navigateByUrl('/students/102');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(el.querySelector('h1')?.textContent).toContain('Priya Nair');
    expect(el.textContent).toContain('ECE2024014');
  });

  it('should show not found state for an unknown student ID', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/students/999');
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Student Not Found');
  });
});

describe('StudentCard', () => {
  it('should display student image, name, roll number, department, and view details link', async () => {
    const service = new StudentService();
    const student = service.getStudentById(101)!;

    await TestBed.configureTestingModule({
      imports: [StudentCard],
      providers: [provideRouter(routes)],
    }).compileComponents();

    const fixture = TestBed.createComponent(StudentCard);
    fixture.componentRef.setInput('student', student);
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('img')?.getAttribute('src')).toBe('/images/students/101.svg');
    expect(el.textContent).toContain('Aarav Sharma');
    expect(el.textContent).toContain('CSE2024001');
    expect(el.textContent).toContain('CSE');
    expect(el.querySelector('a')?.getAttribute('href')).toBe('/students/101');
  });
});
