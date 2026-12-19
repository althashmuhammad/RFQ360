import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { CheckPillsComponent } from '../check-pills.component';
import { landedCost, margin, phaseOne, phaseThree, phaseTwo, productHero, supplier, team } from '../content/product';
import { FlowChipsComponent } from '../flow-chips.component';
import { IconComponent } from '../icon.component';
import { PageHeroComponent } from '../page-hero.component';
import { PageShellComponent } from '../page-shell.component';
import { RevealDirective } from '../reveal.directive';
import { SectionHeaderComponent } from '../section-header.component';
import { accentText, badge, checkDot, featured, glass, glassCard, iconTile } from '../ui';

@Component({
  selector: 'app-product-page',
  imports: [NgTemplateOutlet, PageShellComponent, PageHeroComponent, SectionHeaderComponent, FlowChipsComponent, CheckPillsComponent, IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-shell [compact]="true">
      <app-page-hero [eyebrow]="hero.eyebrow" [title]="hero.title" [accent]="hero.accent" [lead]="hero.lead">
        <nav aria-label="Phases" class="flex flex-wrap justify-center gap-3">
          @for (phase of [one, two, three]; track phase.label; let i = $index) {
            <a [href]="'#phase-' + (i + 1)" (click)="jump($event, i + 1)" [class]="badge + ' inline-flex min-h-11 items-center gap-2 px-4 text-[14px] transition-colors hover:bg-white'">
              <svg [appIcon]="phase.icon" class="size-4"></svg>{{ phase.label }} · {{ phase.title }}
            </a>
          }
        </nav>
      </app-page-hero>
    </app-page-shell>

    <!-- Phase 1 -->
    <section id="phase-1" aria-labelledby="phase-1-title" class="mx-auto w-full max-w-6xl scroll-mt-8 px-6 pt-28 sm:px-8 xl:pt-36">
      <div [class]="'rounded-[clamp(28px,3vw,40px)] p-7 sm:p-10 lg:p-12 ' + glass" appReveal>
        <ng-container *ngTemplateOutlet="phaseHead; context: { $implicit: one, n: 1 }" />
        <ul class="mt-10 grid gap-x-8 gap-y-3 md:grid-cols-2">
          @for (item of one.items; track item.title) {
            <li class="flex gap-4 rounded-[20px] p-4 transition-colors duration-300 hover:bg-white/60">
              <span [class]="checkDot + ' mt-0.5'"><svg appIcon="check" class="size-3.5"></svg></span>
              <span>
                <strong class="block text-[16px] font-semibold tracking-[-.015em]">{{ item.title }}</strong>
                <span class="mt-1 block text-[15px] leading-relaxed text-ink-muted">{{ item.detail }}</span>
              </span>
            </li>
          }
        </ul>
      </div>
    </section>

    <!-- Phase 2 -->
    <section id="phase-2" aria-labelledby="phase-2-title" class="mx-auto w-full max-w-6xl scroll-mt-8 px-6 pt-8 sm:px-8">
      <div [class]="'rounded-[clamp(28px,3vw,40px)] p-7 sm:p-10 lg:p-12 ' + glass" appReveal>
        <ng-container *ngTemplateOutlet="phaseHead; context: { $implicit: two, n: 2 }" />
        <app-flow-chips class="mt-10" [steps]="two.flow" [center]="false" label="Order to delivery flow" />
        <p class="mt-8 max-w-[60ch] text-[16px] leading-relaxed font-medium text-ink">{{ two.note }}</p>
      </div>
    </section>

    <!-- Phase 3 -->
    <section id="phase-3" aria-labelledby="phase-3-title" class="mx-auto w-full max-w-6xl scroll-mt-8 px-6 pt-8 sm:px-8">
      <div [class]="'rounded-[clamp(28px,3vw,40px)] p-7 sm:p-10 lg:p-12 ' + glass + ' ' + featured" appReveal>
        <ng-container *ngTemplateOutlet="phaseHead; context: { $implicit: three, n: 3 }" />
        <ul class="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
          @for (metric of three.metrics; track metric) {
            <li class="flex items-center gap-3 rounded-[18px] border border-white/80 bg-white/55 px-4 py-4 text-[15px] font-semibold shadow-[inset_0_1px_0_#fff]">
              <span class="size-2 shrink-0 rounded-full bg-[#7c3aed] shadow-[0_0_0_3px_#7c3aed26]"></span>{{ metric }}
            </li>
          }
        </ul>
        <p class="mt-8 max-w-[64ch] text-[16px] leading-relaxed font-medium text-ink">{{ three.note }}</p>
      </div>
    </section>

    <ng-template #phaseHead let-phase let-n="n">
      <div class="flex flex-wrap items-start justify-between gap-6">
        <div>
          <span [class]="badge">{{ phase.label }}</span>
          <h2 [id]="'phase-' + n + '-title'" class="mt-5 text-[clamp(26px,2.6vw,36px)] leading-tight font-bold tracking-[-.035em]">{{ phase.title }}</h2>
          <p [class]="'mt-2 text-[17px] font-semibold ' + accentText">{{ phase.tagline }}</p>
          <p class="mt-3 max-w-[56ch] text-[16px] leading-relaxed text-ink-muted">{{ phase.detail }}</p>
        </div>
        <span [class]="iconTile + ' size-14 rounded-[18px]'"><svg [appIcon]="phase.icon" class="size-7"></svg></span>
      </div>
    </ng-template>

    <!-- Landed cost -->
    <section aria-labelledby="landed-title" class="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 pt-32 sm:px-8 lg:grid-cols-[1.1fr_1fr] xl:pt-40">
      <div>
        <app-section-header headingId="landed-title" align="left" [eyebrow]="landed.eyebrow" [title]="landed.title" [accent]="landed.accent" [lead]="landed.lead" />
        <app-check-pills class="mt-8" [items]="landed.factors" [center]="false" icon="coins" />
      </div>
      <div class="relative" [appReveal]="120">
        <div aria-hidden="true" class="absolute -inset-10 -z-10 bg-[radial-gradient(closest-side,#c4a6ff66,transparent)] blur-2xl"></div>
        <figure [class]="'relative overflow-hidden rounded-[28px] p-8 sm:p-10 ' + glass">
          <span aria-hidden="true" class="absolute inset-y-6 left-0 w-[3px] rounded-full bg-[linear-gradient(180deg,#a78bfa,#7c3aed_50%,#9333ea)]"></span>
          <span [class]="iconTile"><svg appIcon="coins" class="size-6"></svg></span>
          <figcaption class="mt-6 text-[19px] font-semibold tracking-[-.02em]">{{ landed.callout.title }}</figcaption>
          <p class="mt-3 text-[16px] leading-relaxed text-ink-muted">{{ landed.callout.text }}</p>
        </figure>
      </div>
    </section>

    <!-- Margin intelligence -->
    <section aria-labelledby="margin-title" class="mx-auto w-full max-w-6xl px-6 pt-32 sm:px-8 xl:pt-40">
      <app-section-header headingId="margin-title" [eyebrow]="margin.eyebrow" [title]="margin.title" [accent]="margin.accent" [lead]="margin.lead" />
      <ol class="mt-14 flex flex-wrap items-center justify-center gap-3" aria-label="Pricing rule inputs" appReveal>
        @for (factor of margin.factors; track factor; let last = $last) {
          <li class="flex items-center gap-3">
            <span [class]="'rounded-[20px] px-5 py-4 text-[16px] font-semibold ' + glass">{{ factor }}</span>
            @if (!last) {
              <span aria-hidden="true" class="grid size-9 place-items-center rounded-full bg-[linear-gradient(180deg,#8954eb,#5514c8)] text-white shadow-[0_6px_14px_#6526d84d]"><svg appIcon="plus" class="size-4"></svg></span>
            }
          </li>
        }
      </ol>
      <p class="mx-auto mt-10 max-w-[52ch] text-center text-[17px] leading-relaxed font-medium" appReveal>{{ margin.note }}</p>
    </section>

    <!-- Supplier intelligence -->
    <section aria-labelledby="supplier-title" class="mx-auto w-full max-w-6xl px-6 pt-32 sm:px-8 xl:pt-40">
      <app-section-header headingId="supplier-title" [eyebrow]="supplier.eyebrow" [title]="supplier.title" [accent]="supplier.accent" [lead]="supplier.lead" />
      <app-check-pills class="mx-auto mt-12 max-w-4xl" [items]="supplier.factors" />
    </section>

    <!-- Team -->
    <section aria-labelledby="team-title" class="mx-auto w-full max-w-6xl px-6 pt-32 sm:px-8 xl:pt-40">
      <app-section-header headingId="team-title" [eyebrow]="team.eyebrow" [title]="team.title" [accent]="team.accent" />
      <ul class="mt-16 flex flex-wrap justify-center gap-5">
        @for (role of team.roles; track role.title; let i = $index) {
          <li class="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]" [appReveal]="(i % 3) * 90">
            <article [class]="glassCard">
              <span [class]="iconTile + ' transition-[scale] duration-[380ms] ease-spring motion-safe:group-hover:scale-[1.06]'"><svg [appIcon]="role.icon" class="size-6"></svg></span>
              <h3 class="mt-6 text-[17px] leading-snug font-semibold tracking-[-.02em]">{{ role.title }}</h3>
              <p class="mt-2 text-[15px] leading-relaxed text-ink-muted">{{ role.detail }}</p>
            </article>
          </li>
        }
      </ul>
    </section>
  `,
})
export class ProductPage {
  protected readonly hero = productHero;
  protected readonly one = phaseOne;
  protected readonly two = phaseTwo;
  protected readonly three = phaseThree;
  protected readonly landed = landedCost;
  protected readonly margin = margin;
  protected readonly supplier = supplier;
  protected readonly team = team;
  protected readonly glass = glass;
  protected readonly featured = featured;
  protected readonly glassCard = glassCard;
  protected readonly iconTile = iconTile;
  protected readonly accentText = accentText;
  protected readonly badge = badge;
  protected readonly checkDot = checkDot;

  /** In-page jump that keeps the URL fragment in sync without a router navigation. */
  protected jump(event: Event, n: number) {
    const target = document.getElementById(`phase-${n}`);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    history.replaceState(history.state, '', `#phase-${n}`);
  }
}
