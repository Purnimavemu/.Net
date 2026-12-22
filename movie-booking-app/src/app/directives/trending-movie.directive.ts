import { Directive, ElementRef, inject, Input, OnChanges, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appTrendingMovie]',
})
export class TrendingMovieDirective implements OnChanges {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);

  @Input() appTrendingMovie = 0;

  ngOnChanges(): void {
    if (this.appTrendingMovie >= 8.5) {
      this.renderer.setStyle(this.el.nativeElement, 'border', '2px solid #f59e0b');
      this.renderer.setStyle(
        this.el.nativeElement,
        'boxShadow',
        '0 8px 24px rgba(245, 158, 11, 0.24)',
      );
    } else {
      this.renderer.removeStyle(this.el.nativeElement, 'border');
      this.renderer.removeStyle(this.el.nativeElement, 'boxShadow');
    }
  }
}
