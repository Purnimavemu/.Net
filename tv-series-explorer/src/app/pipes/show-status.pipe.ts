import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'showStatus',
})
export class ShowStatusPipe implements PipeTransform {
  transform(status: string | null | undefined): string {
    switch (status) {
      case 'Running':
        return 'Currently Airing';
      case 'Ended':
        return 'Series Completed';
      case 'To Be Determined':
        return 'Status Pending';
      case 'In Development':
        return 'Under Development';
      default:
        return status || 'Unknown';
    }
  }
}
