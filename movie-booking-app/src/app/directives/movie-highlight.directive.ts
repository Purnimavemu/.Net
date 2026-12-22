import { Directive, ElementRef, HostListener, inject, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appMovieHighlight]',
})
export class MovieHighlightDirective {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);

  @Input() appMovieHighlight = '#eef2ff';
  private originalBg: string | null = null;

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.originalBg = this.el.nativeElement.style.backgroundColor || '';
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', this.appMovieHighlight);
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'background-color 0.2s ease');
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    if (this.originalBg) {
      this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', this.originalBg);
    } else {
      this.renderer.removeStyle(this.el.nativeElement, 'backgroundColor');
    }
  }
}
