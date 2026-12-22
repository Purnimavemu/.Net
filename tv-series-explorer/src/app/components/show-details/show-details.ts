import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TvShow } from '../../models/show.model';
import { GenreFormatPipe } from '../../pipes/genre-format.pipe';
import { RatingStatusPipe } from '../../pipes/rating-status.pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format.pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description.pipe';
import { ShowStatusPipe } from '../../pipes/show-status.pipe';
import { ShowService } from '../../services/show.service';

@Component({
  selector: 'app-show-details',
  imports: [
    CommonModule,
    RouterLink,
    RatingStatusPipe,
    RuntimeFormatPipe,
    GenreFormatPipe,
    ShortDescriptionPipe,
    ShowStatusPipe,
  ],
  templateUrl: './show-details.html',
  styleUrl: './show-details.css',
})
export class ShowDetails implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly showService = inject(ShowService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly show = signal<TvShow | null>(null);
  protected readonly loading = signal<boolean>(false);
  protected readonly errorMessage = signal<string>('');

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const id = Number(params.get('id'));
      if (!Number.isInteger(id) || id <= 0) {
        this.show.set(null);
        this.errorMessage.set('Invalid show ID.');
        return;
      }
      this.fetchShow(id);
    });
  }

  protected fetchShow(id: number): void {
    this.loading.set(true);
    this.errorMessage.set('');
    this.show.set(null);

    this.showService
      .getShowById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => {
          this.show.set(data);
          this.loading.set(false);
        },
        error: () => {
          this.errorMessage.set('Could not load show details from TVmaze API.');
          this.loading.set(false);
        },
      });
  }
}
