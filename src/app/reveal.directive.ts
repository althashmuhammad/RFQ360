import { afterNextRender, DestroyRef, Directive, ElementRef, inject, input } from '@angular/core';
import { prefersReducedMotion } from './data';

/**
 * Fades an element in and slides it up the first time it scrolls into view.
 * Styles live in styles.css ([data-reveal] / .is-visible). Optional stagger: [appReveal]="120" (ms).
 */
@Directive({
  selector: '[appReveal]',
  host: { 'data-reveal': '', '[style.--reveal-delay]': "delay() + 'ms'" },
})
export class RevealDirective {
  readonly delay = input(0, { alias: 'appReveal', transform: (value: number | string) => Number(value) || 0 });

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
        el.classList.add('is-visible');
        return;
      }
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          el.classList.add('is-visible');
          observer.disconnect();
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
      );
      observer.observe(el);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
