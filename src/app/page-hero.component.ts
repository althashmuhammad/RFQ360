import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { depth } from './ui';

/** Subpage hero inside the page shell: the home hero's eyebrow, type scale and lead, without the globe. */
@Component({
  selector: 'app-page-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative z-10 block' },
  template: `
    <section aria-labelledby="page-title" class="mx-auto w-full max-w-5xl px-6 pt-16 text-center sm:px-8 sm:pt-24" [style.transform]="offset">
      <p class="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/50 px-3.5 py-1.5 text-[13px] font-medium text-ink-muted shadow-[inset_0_1px_0_#fff] backdrop-blur-xl">
        <span class="size-1.5 rounded-full bg-[#7c3aed] shadow-[0_0_0_3px_#7c3aed26]"></span>{{ eyebrow() }}
      </p>
      <h1 id="page-title" class="mx-auto max-w-[20ch] text-[clamp(38px,4.6vw,64px)] leading-[1.04] font-bold tracking-[-.045em] text-balance">
        {{ title() }}@if (accent()) {<span class="bg-[linear-gradient(175deg,#6d28d9_10%,#9333ea_90%)] bg-clip-text text-transparent"> {{ accent() }}</span>}
      </h1>
      <p class="mx-auto mt-6 max-w-[54ch] text-[clamp(17px,1.4vw,20px)] leading-[1.5] tracking-[-.012em] text-ink-muted">{{ lead() }}</p>
      <div class="mt-9 flex flex-wrap items-center justify-center gap-3 empty:hidden"><ng-content /></div>
    </section>
  `,
})
export class PageHeroComponent {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly accent = input('');
  readonly lead = input('');
  protected readonly offset = depth(-6, -5);
}
