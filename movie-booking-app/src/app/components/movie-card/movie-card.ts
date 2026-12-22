import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { MovieHighlightDirective } from '../../directives/movie-highlight.directive';
import { TrendingMovieDirective } from '../../directives/trending-movie.directive';
import { Movie } from '../../models/movie.model';
import { DiscountPipe } from '../../pipes/discount.pipe';
import { MovieDurationPipe } from '../../pipes/movie-duration.pipe';

@Component({
  selector: 'app-movie-card',
  imports: [
    CommonModule,
    MovieHighlightDirective,
    TrendingMovieDirective,
    DiscountPipe,
    MovieDurationPipe,
  ],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css',
})
export class MovieCard {
  readonly movie = input.required<Movie>();
  readonly book = output<number>();
  readonly inspect = output<Movie>();

  protected getStatusBadgeClass(): string {
    switch (this.movie().status) {
      case 'Now Showing':
        return 'bg-success';
      case 'Coming Soon':
        return 'bg-warning text-dark';
      case 'Housefull':
        return 'bg-danger';
    }
  }

  protected getRatingColor(): string {
    const rating = this.movie().rating;
    if (rating >= 8) {
      return '#15803d';
    }
    if (rating >= 5) {
      return '#d97706';
    }
    return '#dc2626';
  }

  protected getPriceColor(): string {
    const discount = this.movie().discountPercent;
    if (discount >= 20) {
      return '#15803d';
    }
    if (discount > 0) {
      return '#0d6efd';
    }
    return '#0f172a';
  }

  protected getAvailabilityPercent(): number {
    const m = this.movie();
    if (m.totalSeats <= 0) {
      return 0;
    }
    return Math.round((m.availableSeats / m.totalSeats) * 100);
  }

  protected getProgressBarClass(): string {
    const pct = this.getAvailabilityPercent();
    if (pct === 0) {
      return 'bg-danger';
    }
    if (pct <= 25) {
      return 'bg-warning';
    }
    return 'bg-success';
  }

  protected onBookClick(): void {
    this.book.emit(this.movie().id);
  }

  protected onInspectClick(): void {
    this.inspect.emit(this.movie());
  }
}
