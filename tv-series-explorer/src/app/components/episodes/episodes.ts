import { CommonModule } from '@angular/common';
import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TvEpisode } from '../../models/show.model';
import { RuntimeFormatPipe } from '../../pipes/runtime-format.pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description.pipe';
import { ShowService } from '../../services/show.service';

@Component({
  selector: 'app-episodes',
  imports: [CommonModule, FormsModule, RouterLink, RuntimeFormatPipe, ShortDescriptionPipe],
  templateUrl: './episodes.html',
  styleUrl: './episodes.css',
})
export class Episodes implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly showService = inject(ShowService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly showId = signal<number>(0);
  protected readonly episodes = signal<TvEpisode[]>([]);
  protected readonly loading = signal<boolean>(false);
  protected readonly errorMessage = signal<string>('');
  protected readonly selectedSeason = signal<string>('All');

  protected readonly seasons = computed(() => {
    const set = new Set<number>();
    for (const ep of this.episodes()) {
      set.add(ep.season);
    }
    return Array.from(set).sort((a, b) => a - b);
  });

  protected readonly filteredEpisodes = computed(() => {
    const season = this.selectedSeason();
    if (season === 'All') {
      return this.episodes();
    }
    const num = Number(season);
    return this.episodes().filter((ep) => ep.season === num);
  });

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const id = Number(params.get('id'));
      if (!Number.isInteger(id) || id <= 0) {
        this.errorMessage.set('Invalid show ID.');
        return;
      }
      this.showId.set(id);
      this.loadEpisodes(id);
    });
  }

  private loadEpisodes(id: number): void {
    this.loading.set(true);
    this.errorMessage.set('');
    this.selectedSeason.set('All');

    this.showService
      .getEpisodesByShowId(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => {
          this.episodes.set(data);
          this.loading.set(false);
        },
        error: () => {
          this.errorMessage.set('Failed to load episodes from TVmaze API.');
          this.loading.set(false);
        },
      });
  }
}
