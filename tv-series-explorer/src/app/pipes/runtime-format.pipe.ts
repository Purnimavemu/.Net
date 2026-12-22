import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'runtimeFormat',
})
export class RuntimeFormatPipe implements PipeTransform {
  transform(minutes: number | null | undefined): string {
    if (minutes === null || minutes === undefined || !Number.isFinite(minutes) || minutes <= 0) {
      return 'N/A';
    }

    const hrs = Math.floor(minutes / 60);
    const mins = Math.round(minutes % 60);

    if (hrs === 0) {
      return `${mins} ${mins === 1 ? 'min' : 'mins'}`;
    }
    if (mins === 0) {
      return `${hrs} ${hrs === 1 ? 'hr' : 'hrs'}`;
    }
    return `${hrs} ${hrs === 1 ? 'hr' : 'hrs'} ${mins} ${mins === 1 ? 'min' : 'mins'}`;
  }
}
