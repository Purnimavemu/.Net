import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Movie, MovieStatus } from '../../models/movie.model';
import { MovieService } from '../../services/movie.service';
import { MovieCard } from '../movie-card/movie-card';

@Component({
  selector: 'app-movies',
  imports: [CommonModule, FormsModule, MovieCard],
  templateUrl: './movies.html',
  styleUrl: './movies.css',
})
export class Movies {
  protected readonly movieService = inject(MovieService);

  protected readonly languages = this.movieService.getLanguages();
  protected readonly statuses: readonly MovieStatus[] = ['Now Showing', 'Coming Soon', 'Housefull'];

  protected readonly selectedLanguage = signal<string>('All');
  protected readonly selectedStatus = signal<string>('All');
  protected readonly bookingMessage = signal<string>('');
  protected readonly selectedMovie = signal<Movie | null>(null);

  protected readonly filteredMovies = computed(() => {
    const lang = this.selectedLanguage();
    const status = this.selectedStatus();
    return this.movieService.movies().filter((movie) => {
      const matchesLang = lang === 'All' || movie.language === lang;
      const matchesStatus = status === 'All' || movie.status === status;
      return matchesLang && matchesStatus;
    });
  });

  protected onBookMovie(movieId: number): void {
    const updated = this.movieService.bookSeat(movieId);
    if (!updated) {
      return;
    }

    if (this.selectedMovie()?.id === updated.id) {
      this.selectedMovie.set(updated);
    }

    if (updated.status === 'Housefull') {
      this.bookingMessage.set(
        `Booked the last seat for "${updated.name}"! This show is now Housefull.`,
      );
    } else {
      this.bookingMessage.set(
        `Booked 1 ticket for "${updated.name}". Remaining seats: ${updated.availableSeats}.`,
      );
    }
  }

  protected onInspectMovie(movie: Movie): void {
    this.selectedMovie.set(movie);
  }

  protected resetFilters(): void {
    this.selectedLanguage.set('All');
    this.selectedStatus.set('All');
  }

  protected clearMessage(): void {
    this.bookingMessage.set('');
  }

  protected clearSelectedMovie(): void {
    this.selectedMovie.set(null);
  }
}
