import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ai, dashboard, featureList, featuresHero } from '../content/features';
import { IconComponent } from '../icon.component';
import { PageHeroComponent } from '../page-hero.component';
import { PageShellComponent } from '../page-shell.component';
import { RevealDirective } from '../reveal.directive';
import { SectionHeaderComponent } from '../section-header.component';
import { accentText, checkDot, featured, glass, glassCard, glassPill, iconTile } from '../ui';

@Component({
  selector: 'app-features-page',
  imports: [PageShellComponent, PageHeroComponent, SectionHeaderComponent, IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-shell [compact]="true">
      <app-page-hero [eyebrow]="hero.eyebrow" [title]="hero.title" [accent]="hero.accent" [lead]="hero.lead" />
    </app-page-shell>

    <section aria-label="All features" class="mx-auto w-full max-w-6xl px-6 pt-28 sm:px-8 xl:pt-36">
      <ul class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        @for (item of features; track item.title; let i = $index) {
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

    <section id="dashboard" aria-labelledby="dashboard-title" class="mx-auto grid w-full max-w-6xl scroll-mt-8 items-center gap-14 px-6 pt-32 sm:px-8 lg:grid-cols-[1fr_1.15fr] xl:pt-40">
      <app-section-header headingId="dashboard-title" align="left" [eyebrow]="dashboard.eyebrow" [title]="dashboard.title" [accent]="dashboard.accent" [lead]="dashboard.lead" />
      <div class="relative" [appReveal]="120">
        <div aria-hidden="true" class="absolute -inset-10 -z-10 bg-[radial-gradient(closest-side,#c4a6ff66,transparent)] blur-2xl"></div>
        <div [class]="'relative rounded-[32px] p-5 sm:p-7 ' + glass">
          <div class="flex items-center justify-between px-2 pb-5">
            <p class="flex items-center gap-3 text-[15px] font-semibold"><span [class]="iconTile + ' size-10 rounded-[13px]'"><svg appIcon="dashboard" class="size-5"></svg></span>Commercial dashboard</p>
            <span aria-hidden="true" class="flex gap-1.5"><i class="size-2.5 rounded-full bg-[#e3d6fb]"></i><i class="size-2.5 rounded-full bg-[#cdb7f8]"></i><i class="size-2.5 rounded-full bg-[#7c3aed]"></i></span>
          </div>
          <ul class="grid gap-2.5 sm:grid-cols-2">
            @for (metric of dashboard.metrics; track metric) {
              <li class="flex items-center gap-3 rounded-[16px] border border-white/80 bg-white/60 px-4 py-3.5 text-[15px] font-medium shadow-[inset_0_1px_0_#fff]">
                <span [class]="checkDot"><svg appIcon="bars" class="size-3.5"></svg></span>{{ metric }}
              </li>
            }
          </ul>
        </div>
      </div>
    </section>

    <section aria-labelledby="ai-title" class="mx-auto w-full max-w-6xl px-6 pt-32 sm:px-8 xl:pt-40">
      <div [class]="'relative overflow-hidden rounded-[clamp(32px,4vw,48px)] px-6 py-14 sm:px-12 sm:py-16 ' + glass + ' ' + featured" appReveal>
        <div aria-hidden="true" class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,#dccbff,transparent_50%),radial-gradient(ellipse_at_0%_100%,#efe6ff,transparent_50%)]"></div>
        <app-section-header headingId="ai-title" [eyebrow]="ai.eyebrow" [title]="ai.title" [accent]="ai.accent" [lead]="ai.lead" />
        <ul class="mt-10 flex flex-wrap justify-center gap-3">
          @for (item of ai.items; track item) {
            <li [class]="glassPill"><span [class]="checkDot"><svg appIcon="sparkle" class="size-3.5"></svg></span>{{ item }}</li>
          }
        </ul>
        <p [class]="'mt-10 text-center text-[clamp(20px,2vw,26px)] font-bold tracking-[-.03em] ' + accentText">{{ ai.tagline }}</p>
      </div>
    </section>
  `,
})
export class FeaturesPage {
  protected readonly hero = featuresHero;
  protected readonly features = featureList;
  protected readonly dashboard = dashboard;
  protected readonly ai = ai;
  protected readonly glass = glass;
  protected readonly glassCard = glassCard;
  protected readonly glassPill = glassPill;
  protected readonly featured = featured;
  protected readonly iconTile = iconTile;
  protected readonly checkDot = checkDot;
  protected readonly accentText = accentText;
}
