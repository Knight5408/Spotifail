import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {
  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  @HostListener('mouseenter') onMouseEnter() {
    this.highlight('rgba(29, 185, 84, 0.1)', 'scale(1.02)');
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.highlight('transparent', 'scale(1)');
  }

  private highlight(backgroundColor: string, transform: string) {
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', backgroundColor);
    this.renderer.setStyle(this.el.nativeElement, 'transform', transform);
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'all 0.3s ease');
  }
}