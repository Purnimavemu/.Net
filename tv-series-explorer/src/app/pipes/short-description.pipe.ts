import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'shortDescription',
})
export class ShortDescriptionPipe implements PipeTransform {
  transform(value: string | null | undefined, maxLength = 150): string {
    if (!value) {
      return 'No description available.';
    }

    const plainText = value.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
    if (!plainText) {
      return 'No description available.';
    }

    if (plainText.length <= maxLength) {
      return plainText;
    }

    return `${plainText.slice(0, maxLength).trimEnd()}...`;
  }
}
