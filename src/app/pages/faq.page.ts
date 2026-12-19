import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { demo, faqHero, faqs } from '../content/faq';
import { FlowChipsComponent } from '../flow-chips.component';
import { IconComponent } from '../icon.component';
import { LiquidButtonComponent } from '../liquid-button.component';
import { PageHeroComponent } from '../page-hero.component';
import { PageShellComponent } from '../page-shell.component';
import { RevealDirective } from '../reveal.directive';
import { SectionHeaderComponent } from '../section-header.component';
import { featured, glass } from '../ui';

@Component({
  selector: 'app-faq-page',
  imports: [PageShellComponent, PageHeroComponent, SectionHeaderComponent, FlowChipsComponent, IconComponent, LiquidButtonComponent, RevealDirective, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-shell [compact]="true">
      <app-page-hero [eyebrow]="hero.eyebrow" [title]="hero.title" [accent]="hero.accent" [lead]="hero.lead" />
    </app-page-shell>

    <section aria-label="Questions and answers" class="mx-auto w-full max-w-3xl px-6 pt-28 sm:px-8 xl:pt-36">
      <ul class="space-y-3">
        @for (item of faqs; track item.q; let i = $index) {
          <li [appReveal]="(i % 4) * 50">
            <details name="faq" [class]="'group rounded-[24px] transition-[background-color,box-shadow] duration-[380ms] ease-glide open:bg-white/65 ' + glass">
              <summary class="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 rounded-[24px] px-6 py-4 text-[16px] font-semibold tracking-[-.015em] [&::-webkit-details-marker]:hidden">
                {{ item.q }}
                <span aria-hidden="true" class="grid size-9 shrink-0 place-items-center rounded-full bg-[#ede4ff] text-[#6d28d9] transition-[rotate,background-color,color] duration-[380ms] ease-spring group-open:rotate-45 group-open:bg-[#7c3aed] group-open:text-white">
                  <svg appIcon="plus" class="size-4"></svg>
                </span>
              </summary>
              <p class="px-6 pb-6 text-[15px] leading-relaxed text-ink-muted">{{ item.a }}</p>
            </details>
          </li>
        }
      </ul>
    </section>

    <section aria-labelledby="demo-title" class="mx-auto w-full max-w-6xl px-6 pt-32 sm:px-8 xl:pt-40">
      <div [class]="'relative overflow-hidden rounded-[clamp(32px,4vw,48px)] px-6 py-14 sm:px-12 sm:py-16 ' + glass + ' ' + featured" appReveal>
        <div aria-hidden="true" class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,#dccbff,transparent_50%),radial-gradient(ellipse_at_0%_100%,#efe6ff,transparent_50%)]"></div>
        <app-section-header headingId="demo-title" [eyebrow]="demo.eyebrow" [title]="demo.title" [accent]="demo.accent" [lead]="demo.lead" />
        <app-flow-chips class="mt-10" [steps]="demo.flow" label="Demo walkthrough" />
        <div class="mt-10 flex justify-center">
          <a appLiquid [span]="360" routerLink="/contact">{{ demo.cta }}</a>
        </div>
      </div>
    </section>
  `,
})
export class FaqPage {
  protected readonly hero = faqHero;
  protected readonly faqs = faqs;
  protected readonly demo = demo;
  protected readonly glass = glass;
  protected readonly featured = featured;
}
