import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { DiscountPipe } from './pipes/discount.pipe';
import { MovieDurationPipe } from './pipes/movie-duration.pipe';
import { MovieService } from './services/movie.service';

describe('Movie Booking App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should render header, footer, and at least 8 movie cards', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-header')).toBeTruthy();
    expect(el.querySelector('app-footer')).toBeTruthy();
    expect(el.querySelectorAll('app-movie-card').length).toBeGreaterThanOrEqual(8);
  });

  it('should format movie names, status badges, and conditional states properly', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('ORBIT OF SILENCE');
    expect(text).toContain('Book Your Tickets');
    expect(text).toContain('Releasing Soon');
    expect(text).toContain('Tickets Unavailable');
    expect(text).toContain('Sold Out');
    expect(text).toContain('Advance Booking Not Started');
    expect(text).toContain('2 hrs 45 mins');
  });

  it('should apply trending border to movies rated 8.5 or above', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const cards = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('.movie-card'),
    ) as HTMLElement[];
    const highlighted = cards.filter((card) => card.style.border.includes('245, 158, 11') || card.style.border.includes('#f59e0b'));
    expect(highlighted.length).toBeGreaterThanOrEqual(2);
  });

  it('should decrement seats on booking and switch status to Housefull at zero', () => {
    const service = TestBed.inject(MovieService);
    const updated = service.bookSeat(5); // Midnight Frequency starts with 1 seat
    expect(updated?.availableSeats).toBe(0);
    expect(updated?.status).toBe('Housefull');
    expect(service.bookSeat(5)).toBeUndefined();
  });

  it('should display No Movies Found when filters match nothing', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    const langSelect = el.querySelector('#languageFilter') as HTMLSelectElement;
    const statusSelect = el.querySelector('#statusFilter') as HTMLSelectElement;

    langSelect.value = 'Malayalam';
    langSelect.dispatchEvent(new Event('change'));
    statusSelect.value = 'Housefull';
    statusSelect.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(el.textContent).toContain('No Movies Found');
  });
});

describe('Custom Pipes', () => {
  it('should calculate discounted price properly', () => {
    const pipe = new DiscountPipe();
    expect(pipe.transform(300, 20)).toBe(240);
    expect(pipe.transform(250, 0)).toBe(250);
  });

  it('should convert duration minutes to hours and minutes', () => {
    const pipe = new MovieDurationPipe();
    expect(pipe.transform(165)).toBe('2 hrs 45 mins');
    expect(pipe.transform(60)).toBe('1 hr');
    expect(pipe.transform(45)).toBe('45 mins');
  });
});
