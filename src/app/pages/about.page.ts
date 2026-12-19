import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CheckPillsComponent } from '../check-pills.component';
import { aboutHero, company, modern, philosophy, story, visionMission } from '../content/about';
import { FlowChipsComponent } from '../flow-chips.component';
import { IconComponent } from '../icon.component';
import { PageHeroComponent } from '../page-hero.component';
import { PageShellComponent } from '../page-shell.component';
import { RevealDirective } from '../reveal.directive';
import { SectionHeaderComponent } from '../section-header.component';
import { accentText, glass, iconTile, liftCard } from '../ui';

@Component({
  selector: 'app-about-page',
  imports: [PageShellComponent, PageHeroComponent, SectionHeaderComponent, FlowChipsComponent, CheckPillsComponent, IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-shell [compact]="true">
      <app-page-hero [eyebrow]="hero.eyebrow" [title]="hero.title" [accent]="hero.accent" [lead]="hero.lead" />
    </app-page-shell>

    <section aria-labelledby="story-title" class="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 pt-28 sm:px-8 lg:grid-cols-[1.15fr_1fr] xl:pt-36">
      <div>
        <app-section-header headingId="story-title" align="left" [eyebrow]="story.eyebrow" [title]="story.title" [accent]="story.accent" [lead]="story.lead" />
        @for (paragraph of story.paragraphs; track $index; let last = $last) {
          <p [class]="'mt-4 max-w-[56ch] text-[17px] leading-relaxed ' + (last ? 'font-semibold text-ink' : 'text-ink-muted')" appReveal>{{ paragraph }}</p>
        }
      </div>
      <div class="relative" [appReveal]="120">
        <div aria-hidden="true" class="absolute -inset-10 -z-10 bg-[radial-gradient(closest-side,#c4a6ff66,transparent)] blur-2xl"></div>
        <figure [class]="'relative overflow-hidden rounded-[28px] p-8 sm:p-10 ' + glass">
          <span aria-hidden="true" class="absolute inset-y-6 left-0 w-[3px] rounded-full bg-[linear-gradient(180deg,#a78bfa,#7c3aed_50%,#9333ea)]"></span>
          <span [class]="iconTile"><svg appIcon="target" class="size-6"></svg></span>
          <figcaption class="mt-6 text-[19px] font-semibold tracking-[-.02em]">{{ story.goal.title }}</figcaption>
          <p [class]="'mt-3 text-[18px] leading-snug font-semibold ' + accentText">{{ story.goal.text }}</p>
          <p class="mt-4 text-[16px] leading-relaxed text-ink-muted">{{ story.goal.note }}</p>
        </figure>
      </div>
    </section>

    <section aria-label="Vision and mission" class="mx-auto w-full max-w-6xl px-6 pt-32 sm:px-8 xl:pt-40">
      <ul class="grid gap-5 lg:grid-cols-2">
        @for (item of visionMission; track item.label; let i = $index) {
          <li [appReveal]="i * 90">
            <article [class]="'group h-full rounded-[32px] p-8 sm:p-10 ' + liftCard + ' ' + glass">
              <div class="flex items-center gap-4">
                <span [class]="iconTile + ' transition-[scale] duration-[380ms] ease-spring motion-safe:group-hover:scale-[1.06]'"><svg [appIcon]="item.icon" class="size-6"></svg></span>
                <h2 class="text-[13px] font-semibold tracking-[.12em] text-ink-muted uppercase">{{ item.label }}</h2>
              </div>
              <h3 [class]="'mt-6 text-[clamp(22px,2.2vw,28px)] leading-tight font-bold tracking-[-.03em] ' + accentText">{{ item.title }}</h3>
              <p class="mt-4 text-[16px] leading-relaxed text-ink-muted">{{ item.detail }}</p>
            </article>
          </li>
        }
      </ul>
    </section>

    <section aria-labelledby="philosophy-title" class="mx-auto w-full max-w-6xl px-6 pt-32 sm:px-8 xl:pt-40">
      <app-section-header headingId="philosophy-title" [eyebrow]="philosophy.eyebrow" [title]="philosophy.title" [accent]="philosophy.accent" [lead]="philosophy.lead" />
      <app-flow-chips class="mx-auto mt-12 max-w-5xl" [steps]="philosophy.flow" label="RFQ360 Pro process" appReveal />
      <p [class]="'mt-10 text-center text-[clamp(20px,2vw,26px)] font-bold tracking-[-.03em] ' + accentText" appReveal>{{ philosophy.closing }}</p>
    </section>

    <section aria-labelledby="company-title" class="mx-auto grid w-full max-w-6xl items-start gap-14 px-6 pt-32 sm:px-8 lg:grid-cols-[1.25fr_1fr] xl:pt-40">
      <div>
        <app-section-header headingId="company-title" align="left" [eyebrow]="company.eyebrow" [title]="company.title" [accent]="company.accent" [lead]="company.lead" />
        <p class="mt-8 text-[13px] font-semibold tracking-[.12em] text-ink-muted uppercase" appReveal>{{ company.areasTitle }}</p>
        <app-check-pills class="mt-4" [items]="company.areas" [center]="false" />
      </div>
      <div [class]="'rounded-[28px] p-8 sm:p-10 ' + glass" [appReveal]="120">
        <div class="flex items-center gap-4">
          <span [class]="iconTile"><svg appIcon="code" class="size-6"></svg></span>
          <h3 class="text-[19px] font-semibold tracking-[-.02em]">Technology</h3>
        </div>
        <dl class="mt-6 divide-y divide-[#e9deff]">
          @for (row of company.technology; track row.label) {
            <div class="flex items-baseline justify-between gap-6 py-4">
              <dt class="text-[14px] font-medium text-ink-muted">{{ row.label }}</dt>
              <dd class="text-right text-[15px] font-semibold">{{ row.value }}</dd>
            </div>
          }
        </dl>
      </div>
    </section>

    <section aria-labelledby="modern-title" class="mx-auto w-full max-w-6xl px-6 pt-32 sm:px-8 xl:pt-40">
      <app-section-header headingId="modern-title" [eyebrow]="modern.eyebrow" [title]="modern.title" [accent]="modern.accent" />
      <app-check-pills class="mx-auto mt-12 max-w-4xl" [items]="modern.items" icon="shield" />
    </section>
  `,
})
export class AboutPage {
  protected readonly hero = aboutHero;
  protected readonly story = story;
  protected readonly visionMission = visionMission;
  protected readonly philosophy = philosophy;
  protected readonly company = company;
  protected readonly modern = modern;
  protected readonly glass = glass;
  protected readonly liftCard = liftCard;
  protected readonly iconTile = iconTile;
  protected readonly accentText = accentText;
}
