import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { TvEpisode, TvShow } from './models/show.model';
import { GenreFormatPipe } from './pipes/genre-format.pipe';
import { RatingStatusPipe } from './pipes/rating-status.pipe';
import { RuntimeFormatPipe } from './pipes/runtime-format.pipe';
import { ShortDescriptionPipe } from './pipes/short-description.pipe';
import { ShowStatusPipe } from './pipes/show-status.pipe';
import { ShowService } from './services/show.service';

const SAMPLE_SHOWS: TvShow[] = [
  {
    id: 1,
    name: 'Under the Dome',
    language: 'English',
    genres: ['Drama', 'Science-Fiction', 'Thriller'],
    status: 'Ended',
    runtime: 60,
    premiered: '2013-06-24',
    officialSite: 'https://www.example.com',
    rating: { average: 8.2 },
    image: null,
    summary: '<p>A small town is suddenly sealed off from the rest of the world.</p>',
  },
  {
    id: 2,
    name: 'Night Signal',
    language: 'Spanish',
    genres: ['Action', 'Mystery'],
    status: 'Running',
    runtime: 45,
    premiered: '2024-01-15',
    officialSite: null,
    rating: { average: 9.1 },
    image: null,
    summary: null,
  },
];

const SAMPLE_EPISODES: TvEpisode[] = [
  {
    id: 101,
    name: 'Pilot',
    season: 1,
    number: 1,
    airdate: '2013-06-24',
    runtime: 45,
    image: null,
    summary: '<p>First episode summary.</p>',
  },
  {
    id: 201,
    name: 'Heads Will Roll',
    season: 2,
    number: 1,
    airdate: '2014-06-30',
    runtime: 60,
    image: null,
    summary: '<p>Season two opener.</p>',
  },
];

describe('TV Series Explorer App', () => {
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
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
    expect(el.textContent).toContain('Welcome to TV Series Explorer');
    expect(el.textContent).toContain('Explore TV Shows');
  });

  it('should call all four TVmaze API endpoints from ShowService', () => {
    const service = TestBed.inject(ShowService);

    service.getAllShows().subscribe((shows) => expect(shows.length).toBe(2));
    httpMock.expectOne('https://api.tvmaze.com/shows?page=0').flush(SAMPLE_SHOWS);

    service.getShowById(1).subscribe((show) => expect(show.name).toBe('Under the Dome'));
    httpMock.expectOne('https://api.tvmaze.com/shows/1').flush(SAMPLE_SHOWS[0]);

    service.searchShows('batman').subscribe((shows) => expect(shows[0].id).toBe(1));
    httpMock
      .expectOne('https://api.tvmaze.com/search/shows?q=batman')
      .flush([{ score: 1, show: SAMPLE_SHOWS[0] }]);

    service.getEpisodesByShowId(1).subscribe((eps) => expect(eps.length).toBe(2));
    httpMock.expectOne('https://api.tvmaze.com/shows/1/episodes').flush(SAMPLE_EPISODES);
  });

  it('should render shows, apply pipes, and show details + episodes via routing', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    const el = fixture.nativeElement as HTMLElement;

    await router.navigateByUrl('/shows');
    fixture.detectChanges();
    httpMock.expectOne('https://api.tvmaze.com/shows?page=0').flush(SAMPLE_SHOWS);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(el.querySelectorAll('app-show-card').length).toBe(2);
    expect(el.textContent).toContain('Drama | Science-Fiction | Thriller');
    expect(el.textContent).toContain('Series Completed');
    expect(el.textContent).toContain('Outstanding');

    await router.navigateByUrl('/shows/1');
    fixture.detectChanges();
    httpMock.expectOne('https://api.tvmaze.com/shows/1').flush(SAMPLE_SHOWS[0]);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(el.textContent).toContain('Under the Dome');
    expect(el.textContent).toContain('24-06-2013');
    expect(el.textContent).toContain('View Episodes');

    await router.navigateByUrl('/shows/1/episodes');
    fixture.detectChanges();
    httpMock.expectOne('https://api.tvmaze.com/shows/1/episodes').flush(SAMPLE_EPISODES);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(el.textContent).toContain('Pilot');
    expect(el.textContent).toContain('Heads Will Roll');
    expect(el.textContent).toContain('45 mins');
  });
});

describe('Custom Pipes', () => {
  it('RatingStatusPipe maps ratings accurately', () => {
    const pipe = new RatingStatusPipe();
    expect(pipe.transform(9.2)).toBe('Outstanding');
    expect(pipe.transform(8.0)).toBe('Excellent');
    expect(pipe.transform(6.5)).toBe('Good');
    expect(pipe.transform(4.9)).toBe('Average');
    expect(pipe.transform(null)).toBe('Not Rated');
  });

  it('RuntimeFormatPipe formats minutes into hours and minutes', () => {
    const pipe = new RuntimeFormatPipe();
    expect(pipe.transform(45)).toBe('45 mins');
    expect(pipe.transform(90)).toBe('1 hr 30 mins');
    expect(pipe.transform(120)).toBe('2 hrs');
    expect(pipe.transform(150)).toBe('2 hrs 30 mins');
    expect(pipe.transform(null)).toBe('N/A');
  });

  it('GenreFormatPipe joins genres with pipes', () => {
    const pipe = new GenreFormatPipe();
    expect(pipe.transform(['Action', 'Drama', 'Comedy'])).toBe('Action | Drama | Comedy');
    expect(pipe.transform([])).toBe('General');
  });

  it('ShortDescriptionPipe strips HTML and truncates with ellipsis', () => {
    const pipe = new ShortDescriptionPipe();
    expect(pipe.transform('<p>Hello <b>World</b></p>', 50)).toBe('Hello World');
    expect(pipe.transform('<p>ABCDEFGHIJ</p>', 5)).toBe('ABCDE...');
    expect(pipe.transform(null, 50)).toBe('No description available.');
  });

  it('ShowStatusPipe maps API statuses to readable labels', () => {
    const pipe = new ShowStatusPipe();
    expect(pipe.transform('Running')).toBe('Currently Airing');
    expect(pipe.transform('Ended')).toBe('Series Completed');
    expect(pipe.transform('To Be Determined')).toBe('Status Pending');
    expect(pipe.transform('In Development')).toBe('Under Development');
  });
});
