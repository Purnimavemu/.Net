import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discount',
})
export class DiscountPipe implements PipeTransform {
  transform(price: number, discountPercent: number): number {
    if (!Number.isFinite(price) || !Number.isFinite(discountPercent) || discountPercent <= 0) {
      return price;
    }
    const clamped = Math.min(discountPercent, 100);
    return Math.round(price * (1 - clamped / 100) * 100) / 100;
  }
}
