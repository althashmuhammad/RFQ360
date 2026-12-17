import { ChangeDetectionStrategy, Component } from '@angular/core';
import { audiences, glance, suite } from './data';
import { IconComponent } from './icon.component';
import { LiquidButtonComponent } from './liquid-button.component';
import { RevealDirective } from './reveal.directive';
import { glass } from './ui';

/** The section after the hero: the capability suite, product at a glance, audiences and a link to the main site. */
@Component({
  selector: 'app-suite-section',
  imports: [IconComponent, LiquidButtonComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative block' },
  template: `
    <section aria-labelledby="suite-title" class="mx-auto w-full max-w-6xl px-6 pt-28 pb-32 sm:px-8 xl:pt-36">
      <header class="text-center" appReveal>
        <p class="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/50 px-3.5 py-1.5 text-[13px] font-medium text-ink-muted shadow-[inset_0_1px_0_#fff] backdrop-blur-xl">
          <span class="size-1.5 rounded-full bg-[#7c3aed] shadow-[0_0_0_3px_#7c3aed26]"></span>Comprehensive Commercial Intelligence Suite
        </p>
        <h2 id="suite-title" class="mx-auto max-w-[22ch] text-[clamp(32px,3.6vw,52px)] leading-[1.06] font-bold tracking-[-.04em] text-balance">
          Everything From Inquiry to Delivery <span class="bg-[linear-gradient(175deg,#6d28d9_10%,#9333ea_90%)] bg-clip-text text-transparent">in One Place</span>
        </h2>
      </header>

      <ul class="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        @for (item of suite; track item.title; let i = $index) {
          <li [appReveal]="(i % 3) * 90">
            <article [class]="cardClass">
              <span class="grid size-12 place-items-center rounded-[15px] border border-white/80 bg-[linear-gradient(145deg,#fdf8ff,#e6d6fd_70%,#d6cafc)] text-[#6d28d9] shadow-[inset_0_1px_2px_#fff,0_4px_12px_-4px_#7045bc40] transition-[scale] duration-[380ms] ease-spring motion-safe:group-hover:scale-[1.06]">
                <svg [appIcon]="item.icon" class="size-6"></svg>
              </span>
              <h3 class="mt-6 text-[17px] leading-snug font-semibold tracking-[-.02em]">{{ item.title }}</h3>
              <p class="mt-2 text-[15px] leading-relaxed text-ink-muted">{{ item.detail }}</p>
            </article>
          </li>
        }
      </ul>

      <div class="mt-24" appReveal>
        <h3 class="text-center text-[13px] font-semibold tracking-[.12em] text-ink-muted uppercase">Product at a Glance</h3>
        <dl [class]="'mt-6 grid grid-cols-2 overflow-hidden rounded-[32px] lg:grid-cols-4 ' + glass">
          @for (stat of glance; track stat.value; let i = $index) {
            <div [class]="statClass(i)">
              <dt class="sr-only">{{ stat.label }}</dt>
              <dd class="text-[clamp(26px,2.6vw,40px)] leading-none font-bold tracking-[-.04em] whitespace-nowrap">
                <span class="bg-[linear-gradient(175deg,#6d28d9_10%,#9333ea_90%)] bg-clip-text text-transparent">{{ stat.value }}</span>
              </dd>
              <dd class="mt-3 text-[14px] font-medium text-ink-muted" aria-hidden="true">{{ stat.label }}</dd>
            </div>
          }
        </dl>
      </div>

      <div class="mt-20 text-center" appReveal>
        <h3 class="text-[13px] font-semibold tracking-[.12em] text-ink-muted uppercase">Best Suited For</h3>
        <ul class="mt-6 flex flex-wrap justify-center gap-3">
          @for (audience of audiences; track audience) {
            <li [class]="'inline-flex items-center gap-2 rounded-full py-2.5 pr-5 pl-3 text-[15px] font-medium ' + glass">
              <span class="grid size-6 place-items-center rounded-full bg-[#ede4ff] text-[#6d28d9]"><svg appIcon="check" class="size-3.5"></svg></span>{{ audience }}
            </li>
          }
        </ul>
      </div>

      <div class="mt-14 flex justify-center" appReveal>
        <a appLiquid [span]="380" href="https://rfq360pro.com" target="_blank" rel="noopener">Visit Site (rfq360pro.com)</a>
      </div>
    </section>
  `,
})
export class SuiteSectionComponent {
  protected readonly suite = suite;
  protected readonly glance = glance;
  protected readonly audiences = audiences;
  protected readonly glass = glass;
  protected readonly cardClass = `group h-full rounded-[28px] p-7 transition-[translate,box-shadow,background-color] duration-[380ms] ease-glide hover:bg-white/60 hover:shadow-[inset_0_1px_0_white,0_0_0_1px_#7c3aed40,0_28px_60px_-22px_#6333be66] motion-safe:hover:-translate-y-1 ${glass}`;

  // Thin dividers between stat cells: vertical between columns, horizontal between the two mobile rows.
  protected statClass(index: number) {
    const base = 'px-6 py-9 text-center lg:py-11';
    const left = index % 2 === 1 ? ' border-l border-[#e9deff]' : ' lg:border-l lg:border-[#e9deff]';
    const top = index >= 2 ? ' border-t border-[#e9deff] lg:border-t-0' : '';
    return base + (index === 0 ? '' : left) + top;
  }
}
