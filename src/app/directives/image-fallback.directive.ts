import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: 'img[appImageFallback]',
  standalone: true
})
export class ImageFallbackDirective implements OnInit {
  @Input() fallbackSrc = 'assets/no-poster.svg';
  @Input() appImageFallback = '';

  constructor(private el: ElementRef<HTMLImageElement>) {}

  ngOnInit(): void {
    this.el.nativeElement.addEventListener('error', () => {
      if (this.el.nativeElement.src !== this.fallbackSrc) {
        this.el.nativeElement.src = this.fallbackSrc;
      }
    });
  }
} 