import { ChangeDetectionStrategy, Component } from '@angular/core';
import { audiences, glance, suite } from './data';
import { IconComponent } from './icon.component';
import { RevealDirective } from './reveal.directive';
import { accentText, eyebrow, glass, glassPill, iconTile, liftCard, sectionTitle } from './ui';

/** The section after the hero: the capability suite, product at a glance, and audiences. */
@Component({
  selector: 'app-suite-section',
  imports: [IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative block' },
  template: `
    <section aria-labelledby="suite-title" class="mx-auto w-full max-w-6xl px-6 pt-28 sm:px-8 xl:pt-36">
      <header class="text-center" appReveal>
        <p [class]="'mx-auto mb-5 ' + eyebrow">
          <span class="size-1.5 rounded-full bg-[#7c3aed] shadow-[0_0_0_3px_#7c3aed26]"></span>Comprehensive Commercial Intelligence Suite
        </p>
        <h2 id="suite-title" [class]="'mx-auto max-w-[22ch] ' + sectionTitle">
          Everything From Inquiry to Delivery <span [class]="accentText">in One Place</span>
        </h2>
      </header>

      <ul class="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        @for (item of suite; track item.title; let i = $index) {
          <li [appReveal]="(i % 3) * 90">
            <article [class]="cardClass">
              <span [class]="iconTile + ' transition-[scale] duration-[380ms] ease-spring motion-safe:group-hover:scale-[1.06]'">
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
                <span [class]="accentText">{{ stat.value }}</span>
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
            <li [class]="glassPill">
              <span class="grid size-6 place-items-center rounded-full bg-[#ede4ff] text-[#6d28d9]"><svg appIcon="check" class="size-3.5"></svg></span>{{ audience }}
            </li>
          }
        </ul>
      </div>

    </section>
  `,
})
export class SuiteSectionComponent {
  protected readonly suite = suite;
  protected readonly glance = glance;
  protected readonly audiences = audiences;
  protected readonly glass = glass;
  protected readonly eyebrow = eyebrow;
  protected readonly sectionTitle = sectionTitle;
  protected readonly accentText = accentText;
  protected readonly glassPill = glassPill;
  protected readonly iconTile = iconTile;
  protected readonly cardClass = `group h-full rounded-[28px] p-7 ${liftCard} ${glass}`;

  // Thin dividers between stat cells: vertical between columns, horizontal between the two mobile rows.
  protected statClass(index: number) {
    const base = 'px-6 py-9 text-center lg:py-11';
    const left = index % 2 === 1 ? ' border-l border-[#e9deff]' : ' lg:border-l lg:border-[#e9deff]';
    const top = index >= 2 ? ' border-t border-[#e9deff] lg:border-t-0' : '';
    return base + (index === 0 ? '' : left) + top;
  }
}
