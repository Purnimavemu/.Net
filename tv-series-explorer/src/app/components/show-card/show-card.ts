import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TvShow } from '../../models/show.model';
import { GenreFormatPipe } from '../../pipes/genre-format.pipe';
import { RatingStatusPipe } from '../../pipes/rating-status.pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format.pipe';
import { ShowStatusPipe } from '../../pipes/show-status.pipe';

@Component({
  selector: 'app-show-card',
  imports: [CommonModule, RouterLink, RatingStatusPipe, RuntimeFormatPipe, GenreFormatPipe, ShowStatusPipe],
  templateUrl: './show-card.html',
  styleUrl: './show-card.css',
})
export class ShowCard {
  @Input({ required: true }) show!: TvShow;

  protected getStatusBadgeClass(): string {
    switch (this.show.status) {
      case 'Running':
        return 'bg-success';
      case 'Ended':
        return 'bg-secondary';
      case 'To Be Determined':
        return 'bg-warning text-dark';
      default:
        return 'bg-info text-dark';
    }
  }
}
