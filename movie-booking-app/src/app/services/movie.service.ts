import { Injectable, signal } from '@angular/core';
import { Movie } from '../models/movie.model';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private readonly moviesSignal = signal<Movie[]>([
    {
      id: 1,
      name: 'Orbit of Silence',
      posterUrl: '/images/movies/1.svg',
      language: 'English',
      genre: 'sci-fi thriller',
      description:
        'When a deep-space relay station stops transmitting near Europa, a lone flight engineer must decode a faint distress loop before orbital decay closes her window home.',
      releaseDate: new Date(2026, 11, 5),
      durationMinutes: 165,
      ticketPrice: 300,
      discountPercent: 20,
      rating: 8.9,
      totalSeats: 100,
      availableSeats: 42,
      status: 'Now Showing',
      showTimings: ['10:30 AM', '02:15 PM', '06:45 PM', '10:00 PM'],
    },
    {
      id: 2,
      name: 'Monsoon Letters',
      posterUrl: '/images/movies/2.svg',
      language: 'Hindi',
      genre: 'romantic drama',
      description:
        'Two strangers exchange handwritten notes left inside books at a heritage Mumbai library, slowly uncovering a shared family history spanning three rainy seasons.',
      releaseDate: new Date(2026, 11, 10),
      durationMinutes: 142,
      ticketPrice: 250,
      discountPercent: 15,
      rating: 8.2,
      totalSeats: 80,
      availableSeats: 28,
      status: 'Now Showing',
      showTimings: ['11:00 AM', '03:00 PM', '07:15 PM'],
    },
    {
      id: 3,
      name: 'Deccan Thunder',
      posterUrl: '/images/movies/3.svg',
      language: 'Telugu',
      genre: 'action adventure',
      description:
        'A retired railway inspector races across rugged canyon lines to protect a priceless archaeological shipment from an elusive syndicate before the monsoon bridge floods.',
      releaseDate: new Date(2026, 11, 12),
      durationMinutes: 158,
      ticketPrice: 280,
      discountPercent: 10,
      rating: 8.6,
      totalSeats: 120,
      availableSeats: 0,
      status: 'Housefull',
      showTimings: ['09:45 AM', '01:30 PM', '05:30 PM', '09:15 PM'],
    },
    {
      id: 4,
      name: 'Kaveri Echoes',
      posterUrl: '/images/movies/4.svg',
      language: 'Tamil',
      genre: 'historical mystery',
      description:
        'An ambitious restoration architect discovers encrypted stone carvings inside a riverside temple courtyard that challenge everything historians believed about a forgotten guild.',
      releaseDate: new Date(2026, 11, 25),
      durationMinutes: 150,
      ticketPrice: 260,
      discountPercent: 0,
      rating: 7.4,
      totalSeats: 90,
      availableSeats: 90,
      status: 'Coming Soon',
      showTimings: ['10:00 AM', '04:00 PM'],
    },
    {
      id: 5,
      name: 'Midnight Frequency',
      posterUrl: '/images/movies/5.svg',
      language: 'English',
      genre: 'cyber mystery',
      description:
        'A night-shift radio technician accidentally tunes into a pirate broadcast predicting citywide power blackouts five minutes before they happen across downtown districts.',
      releaseDate: new Date(2026, 11, 14),
      durationMinutes: 118,
      ticketPrice: 220,
      discountPercent: 25,
      rating: 7.8,
      totalSeats: 60,
      availableSeats: 1,
      status: 'Now Showing',
      showTimings: ['06:00 PM', '09:30 PM'],
    },
    {
      id: 6,
      name: 'Backwater Waltz',
      posterUrl: '/images/movies/6.svg',
      language: 'Malayalam',
      genre: 'family comedy',
      description:
        'Three generations gather at an ancestral houseboat dock to organize a surprise anniversary concert, only for a missing recipe book and a stubborn rooster to derail every plan.',
      releaseDate: new Date(2026, 11, 8),
      durationMinutes: 134,
      ticketPrice: 200,
      discountPercent: 10,
      rating: 8.1,
      totalSeats: 75,
      availableSeats: 19,
      status: 'Now Showing',
      showTimings: ['11:30 AM', '03:45 PM', '07:00 PM'],
    },
    {
      id: 7,
      name: 'Paper Rockets',
      posterUrl: '/images/movies/7.svg',
      language: 'Hindi',
      genre: 'sports drama',
      description:
        'In a quiet hill town without a proper stadium, a group of determined teenagers turns an abandoned quarry into an aeromodelling workshop to qualify for national trials.',
      releaseDate: new Date(2027, 0, 8),
      durationMinutes: 129,
      ticketPrice: 240,
      discountPercent: 5,
      rating: 6.8,
      totalSeats: 100,
      availableSeats: 100,
      status: 'Coming Soon',
      showTimings: ['12:00 PM', '06:30 PM'],
    },
    {
      id: 8,
      name: 'Static Drift',
      posterUrl: '/images/movies/8.svg',
      language: 'English',
      genre: 'street racing',
      description:
        'An underground mechanic accepts one last midnight circuit challenge through fog-covered coastal tunnels, testing his rebuilt hatchback against a rival tech consortium.',
      releaseDate: new Date(2026, 10, 29),
      durationMinutes: 106,
      ticketPrice: 180,
      discountPercent: 0,
      rating: 4.6,
      totalSeats: 50,
      availableSeats: 34,
      status: 'Now Showing',
      showTimings: ['01:00 PM', '05:00 PM', '08:45 PM'],
    },
    {
      id: 9,
      name: 'Saffron Horizon',
      posterUrl: '/images/movies/9.svg',
      language: 'Telugu',
      genre: 'period epic',
      description:
        'A young cartographer joins a diplomatic caravan across sunlit plateaus to map ancient trade passes before rival kingdoms close the mountain gates for winter.',
      releaseDate: new Date(2026, 11, 3),
      durationMinutes: 174,
      ticketPrice: 320,
      discountPercent: 20,
      rating: 9.1,
      totalSeats: 150,
      availableSeats: 63,
      status: 'Now Showing',
      showTimings: ['10:00 AM', '02:30 PM', '07:30 PM'],
    },
  ]);

  readonly movies = this.moviesSignal.asReadonly();

  getLanguages(): string[] {
    return Array.from(new Set(this.moviesSignal().map((movie) => movie.language)));
  }

  bookSeat(movieId: number): Movie | undefined {
    let bookedMovie: Movie | undefined;

    this.moviesSignal.update((list) =>
      list.map((movie) => {
        if (movie.id !== movieId || movie.status !== 'Now Showing' || movie.availableSeats <= 0) {
          return movie;
        }
        const remaining = movie.availableSeats - 1;
        const updated: Movie = {
          ...movie,
          availableSeats: remaining,
          status: remaining === 0 ? 'Housefull' : movie.status,
        };
        bookedMovie = updated;
        return updated;
      }),
    );

    return bookedMovie;
  }
}
