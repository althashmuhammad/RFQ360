import { ChangeDetectionStrategy, Component } from '@angular/core';
import { industries, industriesHero } from '../content/industries';
import { GccSectionComponent } from '../gcc-section.component';
import { IconComponent } from '../icon.component';
import { PageHeroComponent } from '../page-hero.component';
import { PageShellComponent } from '../page-shell.component';
import { RevealDirective } from '../reveal.directive';
import { glassCard, iconTile } from '../ui';

@Component({
  selector: 'app-industries-page',
  imports: [PageShellComponent, PageHeroComponent, GccSectionComponent, IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-shell [compact]="true">
      <app-page-hero [eyebrow]="hero.eyebrow" [title]="hero.title" [accent]="hero.accent" [lead]="hero.lead" />
    </app-page-shell>

    <section aria-label="Industries we serve" class="mx-auto w-full max-w-6xl px-6 pt-28 sm:px-8 xl:pt-36">
      <ul class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        @for (item of industries; track item.title; let i = $index) {
          <li [appReveal]="(i % 3) * 90">
            <article [class]="glassCard">
              <span [class]="iconTile + ' transition-[scale] duration-[380ms] ease-spring motion-safe:group-hover:scale-[1.06]'"><svg [appIcon]="item.icon" class="size-6"></svg></span>
              <h3 class="mt-6 text-[17px] leading-snug font-semibold tracking-[-.02em]">{{ item.title }}</h3>
              <p class="mt-2 text-[15px] leading-relaxed text-ink-muted">{{ item.detail }}</p>
            </article>
          </li>
        }
      </ul>
    </section>

    <app-gcc-section eyebrow="Regional Fit" />
  `,
})
export class IndustriesPage {
  protected readonly hero = industriesHero;
  protected readonly industries = industries;
  protected readonly glassCard = glassCard;
  protected readonly iconTile = iconTile;
}
