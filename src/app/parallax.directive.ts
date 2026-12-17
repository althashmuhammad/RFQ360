import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';
import { prefersReducedMotion } from './data';

/** Writes eased pointer (-1..1) and scroll offsets to --px / --py / --sy so layers move without change detection. */
@Directive({
  selector: '[appParallax]',
  host: { style: '--px: 0; --py: 0; --sy: 0' },
})
export class ParallaxDirective {
  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (prefersReducedMotion()) return;
      let targetX = 0, targetY = 0, x = 0, y = 0, scroll = window.scrollY, smoothScroll = scroll, raf = 0;
      const tick = () => {
        x += (targetX - x) * 0.07;
        y += (targetY - y) * 0.07;
        smoothScroll += (scroll - smoothScroll) * 0.18;
        el.style.setProperty('--px', x.toFixed(4));
        el.style.setProperty('--py', y.toFixed(4));
        el.style.setProperty('--sy', smoothScroll.toFixed(2));
        raf = Math.abs(targetX - x) + Math.abs(targetY - y) + Math.abs(scroll - smoothScroll) > 0.002 ? requestAnimationFrame(tick) : 0;
      };
      const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
      const pointer = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        targetX = (event.clientX / window.innerWidth) * 2 - 1;
        targetY = (event.clientY / window.innerHeight) * 2 - 1;
        kick();
      };
      const onScroll = () => { scroll = window.scrollY; kick(); };
      window.addEventListener('pointermove', pointer, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => {
        cancelAnimationFrame(raf);
        window.removeEventListener('pointermove', pointer);
        window.removeEventListener('scroll', onScroll);
      });
    });
  }
}
