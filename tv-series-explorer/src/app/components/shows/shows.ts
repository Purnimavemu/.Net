import { CommonModule } from '@angular/common';
import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { TvShow } from '../../models/show.model';
import { ShowService } from '../../services/show.service';
import { ShowCard } from '../show-card/show-card';

@Component({
  selector: 'app-shows',
  imports: [CommonModule, FormsModule, ShowCard],
  templateUrl: './shows.html',
  styleUrl: './shows.css',
})
export class Shows implements OnInit {
  private readonly showService = inject(ShowService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly shows = signal<TvShow[]>([]);
  protected readonly loading = signal<boolean>(false);
  protected readonly errorMessage = signal<string>('');

  protected readonly searchQuery = signal<string>('');
  protected readonly activeSearchTerm = signal<string>('');
  protected readonly selectedLanguage = signal<string>('All');
  protected readonly selectedGenre = signal<string>('All');
  protected readonly selectedMinRating = signal<string>('0');
  protected readonly selectedStatus = signal<string>('All');
  protected readonly visibleCount = signal<number>(24);

  protected readonly languages = computed(() => {
    const langs = new Set<string>();
    for (const show of this.shows()) {
      if (show.language) {
        langs.add(show.language);
      }
    }
    return Array.from(langs).sort();
  });

  protected readonly genres = computed(() => {
    const genreSet = new Set<string>();
    for (const show of this.shows()) {
      for (const genre of show.genres) {
        genreSet.add(genre);
      }
    }
    return Array.from(genreSet).sort();
  });

  protected readonly statuses = computed(() => {
    const statusSet = new Set<string>();
    for (const show of this.shows()) {
      if (show.status) {
        statusSet.add(show.status);
      }
    }
    return Array.from(statusSet).sort();
  });

  protected readonly filteredShows = computed(() => {
    const lang = this.selectedLanguage();
    const genre = this.selectedGenre();
    const minRating = Number(this.selectedMinRating()) || 0;
    const status = this.selectedStatus();

    return this.shows().filter((show) => {
      const matchesLang = lang === 'All' || show.language === lang;
      const matchesGenre = genre === 'All' || show.genres.includes(genre);
      const matchesStatus = status === 'All' || show.status === status;
      const avg = show.rating.average;
      const matchesRating = minRating === 0 || (avg !== null && avg >= minRating);
      return matchesLang && matchesGenre && matchesStatus && matchesRating;
    });
  });

  protected readonly displayedShows = computed(() =>
    this.filteredShows().slice(0, this.visibleCount()),
  );

  ngOnInit(): void {
    this.loadAllShows();
  }

  protected loadAllShows(): void {
    this.loading.set(true);
    this.errorMessage.set('');
    this.activeSearchTerm.set('');
    this.visibleCount.set(24);

    this.showService
      .getAllShows()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => {
          this.shows.set(data);
          this.loading.set(false);
        },
        error: () => {
          this.errorMessage.set('Failed to load TV shows from TVmaze API. Please try again.');
          this.loading.set(false);
        },
      });
  }

  protected onSearch(): void {
    const trimmed = this.searchQuery().trim();
    if (!trimmed) {
      this.loadAllShows();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');
    this.activeSearchTerm.set(trimmed);
    this.visibleCount.set(24);

    this.showService
      .searchShows(trimmed)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => {
          this.shows.set(data);
          this.loading.set(false);
        },
        error: () => {
          this.errorMessage.set(`Unable to search shows for "${trimmed}". Please try again.`);
          this.loading.set(false);
        },
      });
  }

  protected clearSearchAndFilters(): void {
    this.searchQuery.set('');
    this.selectedLanguage.set('All');
    this.selectedGenre.set('All');
    this.selectedMinRating.set('0');
    this.selectedStatus.set('All');
    this.visibleCount.set(24);

    if (this.activeSearchTerm()) {
      this.loadAllShows();
    }
  }

  protected loadMore(): void {
    this.visibleCount.update((count) => count + 24);
  }
}
