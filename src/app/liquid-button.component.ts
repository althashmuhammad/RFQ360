import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, input, viewChild } from '@angular/core';

let seq = 0;

/**
 * Liquid glass pill: a glossy idle state that cross-fades to a deeper liquid state on hover/focus,
 * while a spring "squeeze" follows the cursor along the pill's outline.
 * Usage: <button appLiquid size="lg" (click)="...">Request a Demo</button>, or <a appLiquid href="...">…</a>
 * The label is projected; the arrow is part of the button.
 */
@Component({
  selector: 'button[appLiquid], a[appLiquid]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'lg-btn',
    '[class.lg-sm]': "size() === 'sm'",
    '(pointerenter)': 'onEnter($any($event))',
    '(pointermove)': 'onMove($any($event))',
    '(pointerleave)': 'onLeave()',
    '(focus)': 'onFocus()',
    '(blur)': 'onLeave()',
    '[style.width.px]': "size() === 'lg' ? span() : null",
    '[style.aspect-ratio]': "size() === 'lg' ? span() + ' / 96' : null",
  },
  styles: `
    :host{position:relative;display:inline-block;width:290px;max-width:100%;height:auto;aspect-ratio:290/96;padding:0;border:0;background:none;text-decoration:none;
      cursor:pointer;font:600 17px Inter,system-ui,sans-serif;color:#fff;outline:none;
      -webkit-tap-highlight-color:transparent}
    :host(.lg-sm){width:212px;height:70px;aspect-ratio:auto;margin-block:-3px;font-size:14px}
    .lg-art,.lg-glass{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
    .lg-glass{-webkit-backdrop-filter:blur(14px) saturate(180%);backdrop-filter:blur(14px) saturate(180%)}
    .lg-art{overflow:visible;filter:drop-shadow(0 14px 16px rgba(123,63,232,.28));transition:filter .45s}
    :host(.lg-sm) .lg-art{filter:drop-shadow(0 9px 11px rgba(123,63,232,.28))}
    .lg-idle,.lg-hover{transition:opacity .45s ease}
    .lg-hover{opacity:0}
    .lg-label{position:relative;display:flex;align-items:center;justify-content:center;gap:18px;height:100%;
      text-shadow:0 1px 6px rgba(50,0,130,.3)}
    :host(.lg-sm) .lg-label{gap:10px}
    .lg-label i{font-style:normal;display:flex;transition:transform .45s cubic-bezier(.3,1.6,.5,1)}
    :host(.lg-sm) .lg-arrow{width:15px;height:12px}

    /* Colours stay the same on hover/focus: only the liquid shape, glow and arrow move. */
    :host(:hover) .lg-art,:host(:focus-visible) .lg-art{filter:drop-shadow(0 10px 18px rgba(98,30,230,.5))}
    :host(:hover) .lg-label i,:host(:focus-visible) .lg-label i{transform:translateX(5px)}
    :host(:focus-visible) .lg-label span{text-decoration:underline;text-underline-offset:5px}
    :host(:active) .lg-label{transform:scale(.97)}
    @media (prefers-reduced-motion:reduce){:host *{transition:none!important}}
  `,
  template: `
    <span #glass class="lg-glass"></span>
    <svg class="lg-art" [attr.viewBox]="'0 0 ' + span() + ' 96'" aria-hidden="true">
      <defs>
        <path #shape [attr.id]="id('shape')" />
        <clipPath [attr.id]="id('clip')"><use [attr.href]="ref('shape')" /></clipPath>
        <linearGradient [attr.id]="id('a')" x1="0" y1="0" x2="1" y2=".4">
          <stop offset="0" stop-color="#9b66ff" /><stop offset=".6" stop-color="#9a68fb" /><stop offset="1" stop-color="#7434e2" />
        </linearGradient>
        <linearGradient [attr.id]="id('b')" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#9a5cf8" /><stop offset=".45" stop-color="#7430ee" /><stop offset=".8" stop-color="#5514e0" /><stop offset="1" stop-color="#6a2af0" />
        </linearGradient>
        <linearGradient [attr.id]="id('gloss')" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff" stop-opacity=".65" /><stop offset="1" stop-color="#fff" stop-opacity=".06" />
        </linearGradient>
        <radialGradient [attr.id]="id('pink')"><stop offset="0" stop-color="#f3c4ff" /><stop offset="1" stop-color="#d27bff" stop-opacity="0" /></radialGradient>
        <radialGradient [attr.id]="id('blue')"><stop offset="0" stop-color="#9fd8ff" /><stop offset="1" stop-color="#5a8cff" stop-opacity="0" /></radialGradient>
        <radialGradient [attr.id]="id('deep')"><stop offset="0" stop-color="#5a14d6" /><stop offset="1" stop-color="#5a14d6" stop-opacity="0" /></radialGradient>
        <filter [attr.id]="id('soft')" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6" /></filter>
      </defs>

      <g [attr.clip-path]="url('clip')">
        <!-- default state -->
        <g class="lg-idle" [attr.transform]="stretch()">
          <rect width="290" height="96" [attr.fill]="url('a')" opacity=".95" />
          <ellipse cx="225" cy="74" rx="52" ry="30" [attr.fill]="url('deep')" />
          <rect x="50" y="21" width="190" height="24" rx="12" [attr.fill]="url('gloss')" />
        </g>
        <!-- hover state -->
        <g class="lg-hover" [attr.transform]="stretch()">
          <rect width="290" height="96" [attr.fill]="url('b')" />
          <ellipse cx="34" cy="27" rx="38" ry="19" [attr.fill]="url('pink')" />
          <ellipse cx="258" cy="27" rx="44" ry="23" [attr.fill]="url('pink')" />
          <ellipse cx="264" cy="69" rx="34" ry="17" [attr.fill]="url('pink')" />
          <ellipse cx="28" cy="69" rx="34" ry="18" [attr.fill]="url('blue')" />
          <ellipse cx="120" cy="74" rx="60" ry="11" [attr.fill]="url('blue')" />
          <ellipse cx="135" cy="22" rx="70" ry="10" [attr.fill]="url('blue')" opacity=".7" />
        </g>
        <!-- inner glass rim -->
        <use [attr.href]="ref('shape')" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="5" [attr.filter]="url('soft')" />
      </g>
      <use class="lg-idle" [attr.href]="ref('shape')" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="1.3" />
      <use class="lg-hover" [attr.href]="ref('shape')" fill="none" stroke="#7a35e8" stroke-opacity=".8" stroke-width="1.2" />
    </svg>
    <span class="lg-label">
      <span><ng-content /></span>
      <i><svg class="lg-arrow" width="18" height="14" viewBox="0 0 18 14" aria-hidden="true"><path d="M1 7h15M10 1l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg></i>
    </span>
  `,
})
export class LiquidButtonComponent {
  readonly size = input<'sm' | 'lg'>('lg');
  /** Width of the pill's drawing in px at the large size (290 is the original design); widen it for longer labels. */
  readonly span = input(290);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly shape = viewChild.required<ElementRef<SVGPathElement>>('shape');
  private readonly glass = viewChild.required<ElementRef<HTMLSpanElement>>('glass');
  private readonly uid = ++seq;
  private readonly still = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  // t: hover amount (0 to 1). mx: where the squeeze sits, following the cursor. Springs give the liquid wobble.
  private t = 0; private v = 0; private target = 0;
  private mx = 145; private mv = 0; private mTarget = 145;
  private raf = 0;

  protected id(name: string) { return `lg-${name}-${this.uid}`; }
  protected ref(name: string) { return `#${this.id(name)}`; }
  protected url(name: string) { return `url(#${this.id(name)})`; }
  protected stretch() { return this.span() === 290 ? null : `scale(${this.span() / 290} 1)`; }

  constructor() {
    if (this.host instanceof HTMLButtonElement && !this.host.hasAttribute('type')) this.host.type = 'button';
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => { this.mx = this.mTarget = this.span() / 2; this.draw(); });
    destroyRef.onDestroy(() => cancelAnimationFrame(this.raf));
  }

  private path(t: number, mx: number) {
    const SQUEEZE = 0.09, SPREAD = 34; // strength and width of the pinch
    const cx = this.span() / 2, cy = 46;
    const w = this.span() - 54 + 22 * t, h = 55 + 2 * t, r = h / 2;
    const L = cx - w / 2, R = cx + w / 2;
    const pts: string[] = [];
    const add = (x: number, y: number) => {
      const near = Math.exp(-(((x - mx) / SPREAD) ** 2));
      pts.push(`${x.toFixed(2)},${(cy + (y - cy) * (1 - SQUEEZE * t * near)).toFixed(2)}`);
    };
    const line = (x0: number, x1: number, y: number) => { for (let i = 0; i < 70; i++) add(x0 + ((x1 - x0) * i) / 70, y); };
    const arc = (x: number, from: number) => {
      for (let i = 0; i < 36; i++) {
        const a = from + (Math.PI * i) / 36;
        add(x + r * Math.cos(a), cy + r * Math.sin(a));
      }
    };
    line(L + r, R - r, cy - r);
    arc(R - r, -Math.PI / 2);
    line(R - r, L + r, cy + r);
    arc(L + r, Math.PI / 2);
    return 'M' + pts.join('L') + 'Z';
  }

  // The clip path is in viewBox units; scale it to the rendered size so the glass blur lines up.
  private draw() {
    const d = this.path(this.t, this.mx);
    this.shape().nativeElement.setAttribute('d', d);
    const k = this.host.clientWidth / this.span() || 1;
    const clip = k === 1 ? d : d.replace(/-?\d+(\.\d+)?/g, (n) => (parseFloat(n) * k).toFixed(2));
    this.glass().nativeElement.style.clipPath = `path('${clip}')`;
  }

  private tick = () => {
    this.v = (this.v + (this.target - this.t) * 0.09) * 0.8;
    this.t += this.v;
    this.mv = (this.mv + (this.mTarget - this.mx) * 0.14) * 0.7;
    this.mx += this.mv;
    const done = Math.abs(this.v) < 0.001 && Math.abs(this.target - this.t) < 0.001 && Math.abs(this.mv) < 0.05 && Math.abs(this.mTarget - this.mx) < 0.05;
    if (done) { this.t = this.target; this.mx = this.mTarget; }
    this.draw();
    this.raf = done ? 0 : requestAnimationFrame(this.tick);
  };

  private run() {
    if (this.still?.matches) { this.t = this.target; this.mx = this.mTarget; this.draw(); }
    else if (!this.raf) this.raf = requestAnimationFrame(this.tick);
  }

  private toX(event: PointerEvent) {
    const box = this.host.getBoundingClientRect();
    return ((event.clientX - box.left) * this.span()) / box.width;
  }

  protected onEnter(event: PointerEvent) { this.mx = this.mTarget = this.toX(event); this.target = 1; this.run(); }
  protected onMove(event: PointerEvent) { this.mTarget = this.toX(event); this.target = 1; this.run(); }
  protected onLeave() { this.target = 0; this.run(); }
  protected onFocus() { if (this.host.matches(':focus-visible')) { this.mTarget = this.span() / 2; this.target = 1; this.run(); } }
}
