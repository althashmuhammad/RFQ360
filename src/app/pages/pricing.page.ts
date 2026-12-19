import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { addons, effectiveMonthly, implementation, pricingHero, Tier, tiers, usd, yearlySaving } from '../content/pricing';
import { IconComponent } from '../icon.component';
import { PageHeroComponent } from '../page-hero.component';
import { PageShellComponent } from '../page-shell.component';
import { RevealDirective } from '../reveal.directive';
import { SectionHeaderComponent } from '../section-header.component';
import { SuiteSectionComponent } from '../suite-section.component';
import { accentText, badge, checkDot, featured, glass, glassButton, liftCard, purpleButton } from '../ui';

@Component({
  selector: 'app-pricing-page',
  imports: [PageShellComponent, PageHeroComponent, SectionHeaderComponent, SuiteSectionComponent, IconComponent, RevealDirective, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-shell [compact]="true">
      <app-page-hero [eyebrow]="hero.eyebrow" [title]="hero.title" [accent]="hero.accent" [lead]="hero.lead">
        <fieldset class="relative">
          <legend class="sr-only">Billing period</legend>
          <div [class]="'relative grid grid-cols-2 rounded-full p-1.5 ' + glass">
            <span aria-hidden="true" [class]="'absolute inset-y-1.5 left-1.5 w-[calc(50%-6px)] rounded-full bg-[linear-gradient(180deg,#8954eb_0%,#7027dd_49%,#5514c8_100%)] shadow-[inset_0_1px_2px_#f9e6ffa8,0_9px_20px_#6526d84d] transition-[translate] duration-[420ms] ease-ios ' + (yearly() ? 'translate-x-full' : '')"></span>
            <label [class]="optionClass(!yearly())">
              <input type="radio" name="billing" class="sr-only" [checked]="!yearly()" (change)="yearly.set(false)" />Monthly
            </label>
            <label [class]="optionClass(yearly())">
              <input type="radio" name="billing" class="sr-only" [checked]="yearly()" (change)="yearly.set(true)" />Yearly
              <span [class]="'rounded-full px-2 py-0.5 text-[11px] font-bold transition-colors ' + (yearly() ? 'bg-white/25 text-white' : 'bg-[#ede4ff] text-[#6d28d9]')">2 months free</span>
            </label>
          </div>
        </fieldset>
      </app-page-hero>
    </app-page-shell>

    <section aria-label="Plans" class="mx-auto w-full max-w-7xl px-6 pt-24 sm:px-8 xl:pt-32">
      <ul class="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-4">
        @for (tier of tiers; track tier.name; let i = $index) {
          <li [appReveal]="(i % 4) * 80">
            <article [attr.aria-labelledby]="'tier-' + i" [class]="tierClass(tier)">
              <div class="flex min-h-7 items-center justify-between gap-3">
                <h3 [id]="'tier-' + i" class="text-[20px] font-bold tracking-[-.03em]">{{ tier.name }}</h3>
                @if (tier.popular) { <span [class]="badge + ' inline-flex items-center gap-1'"><svg appIcon="sparkle" class="size-3.5"></svg>Most Popular</span> }
              </div>
              <p [class]="'mt-1 text-[15px] font-semibold ' + accentText">{{ tier.subtitle }}</p>
              <p class="mt-6 flex items-baseline gap-1.5">
                <span [class]="'text-[46px] leading-none font-bold tracking-[-.05em] tabular-nums ' + accentText">{{ usd(yearly() ? effective(tier) : tier.monthly) }}</span>
                <span class="text-[15px] font-medium text-ink-muted">/ month</span>
              </p>
              <p class="mt-2 min-h-10 text-[13px] leading-snug text-ink-muted">
                @if (yearly()) { {{ usd(tier.yearly) }} billed yearly · <strong class="font-semibold text-[#6d28d9]">Save {{ usd(saving(tier)) }}</strong> }
                @else { Billed monthly · or {{ usd(tier.yearly) }}/year billed yearly }
              </p>
              <p class="mt-4 text-[15px] leading-relaxed font-medium">{{ tier.summary }}</p>
              <ul class="mt-6 space-y-2.5 border-t border-[#e9deff] pt-6">
                @for (feature of tier.features; track feature) {
                  <li class="flex items-start gap-3 text-[14px] leading-snug"><span [class]="checkDot + ' size-5'"><svg appIcon="check" class="size-3"></svg></span>{{ feature }}</li>
                }
              </ul>
              <div class="mt-auto pt-8">
                <a routerLink="/contact" [class]="(tier.popular ? purpleButton + ' h-12 w-full' : glassButton + ' w-full')">{{ tier.cta }}</a>
              </div>
            </article>
          </li>
        }
      </ul>
    </section>

    <section aria-labelledby="billing-title" class="mx-auto w-full max-w-6xl px-6 pt-32 sm:px-8 xl:pt-40">
      <app-section-header headingId="billing-title" eyebrow="Compare Billing" title="Monthly vs" accent="Yearly" />
      <div [class]="tableWrap" appReveal>
        <table class="w-full min-w-[640px] text-left text-[15px]">
          <thead><tr class="text-[13px] tracking-[.08em] text-ink-muted uppercase">
            <th scope="col" [class]="th">Plan</th><th scope="col" [class]="th">Monthly Billing</th><th scope="col" [class]="th">Yearly Billing</th><th scope="col" [class]="th">Effective Monthly</th><th scope="col" [class]="th">Yearly Saving</th>
          </tr></thead>
          <tbody>
            @for (tier of tiers; track tier.name) {
              <tr [class]="'border-t border-[#e9deff] ' + (tier.popular ? 'bg-white/55' : '')">
                <th scope="row" [class]="td + ' font-semibold'">{{ tier.name }} @if (tier.popular) { <span [class]="badge + ' ml-2 text-[11px]'">Most Popular</span> }</th>
                <td [class]="td">{{ usd(tier.monthly) }}/month</td>
                <td [class]="td">{{ usd(tier.yearly) }}/year</td>
                <td [class]="td">{{ usd(effective(tier)) }}/month</td>
                <td [class]="td + ' font-semibold text-[#6d28d9]'">{{ usd(saving(tier)) }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </section>

    <app-suite-section />

    <section aria-labelledby="addons-title" class="mx-auto w-full max-w-4xl px-6 pt-32 sm:px-8 xl:pt-40">
      <app-section-header headingId="addons-title" eyebrow="Optional Add-ons" title="Extend" accent="RFQ360 Pro" />
      <div [class]="tableWrap" appReveal>
        <table class="w-full min-w-[480px] text-left text-[15px]">
          <thead><tr class="text-[13px] tracking-[.08em] text-ink-muted uppercase"><th scope="col" [class]="th">Add-on</th><th scope="col" [class]="th + ' text-right'">Price</th></tr></thead>
          <tbody>
            @for (addon of addons; track addon.name) {
              <tr class="border-t border-[#e9deff]">
                <th scope="row" [class]="td + ' font-semibold'">{{ addon.name }}</th>
                <td [class]="td + ' text-right text-ink-muted'">{{ addon.price }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </section>

    <section aria-labelledby="impl-title" class="mx-auto w-full max-w-6xl px-6 pt-32 sm:px-8 xl:pt-40">
      <app-section-header headingId="impl-title" eyebrow="Getting Started" title="Implementation Is" accent="Simple" />
      <ol class="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        @for (step of steps; track step.title; let i = $index) {
          <li [class]="i % 3 < 2 ? linked : 'relative'" [appReveal]="(i % 3) * 80">
            <article [class]="stepCard">
              <span class="grid size-9 place-items-center rounded-full border border-white/80 bg-[linear-gradient(145deg,#fdf8ff,#e6d6fd_70%,#d6cafc)] text-[14px] font-bold text-[#6d28d9] tabular-nums shadow-[inset_0_1px_2px_#fff,0_0_0_4px_#f8f5ff,0_4px_12px_-4px_#7045bc40]">{{ i + 1 }}</span>
              <h3 class="mt-5 text-[17px] leading-snug font-semibold tracking-[-.02em]">{{ step.title }}</h3>
              <p class="mt-2 text-[15px] leading-relaxed text-ink-muted">{{ step.detail }}</p>
            </article>
          </li>
        }
      </ol>
    </section>
  `,
})
export class PricingPage {
  protected readonly hero = pricingHero;
  protected readonly tiers = tiers;
  protected readonly addons = addons;
  protected readonly steps = implementation;
  protected readonly yearly = signal(false);
  protected readonly usd = usd;
  protected readonly effective = effectiveMonthly;
  protected readonly saving = yearlySaving;

  protected readonly glass = glass;
  protected readonly badge = badge;
  protected readonly checkDot = checkDot;
  protected readonly accentText = accentText;
  protected readonly purpleButton = purpleButton;
  protected readonly glassButton = glassButton;
  protected readonly tableWrap = `mt-12 overflow-x-auto rounded-[28px] ${glass}`;
  protected readonly th = 'px-6 py-4 font-semibold';
  protected readonly td = 'px-6 py-4';
  protected readonly stepCard = `h-full rounded-[24px] p-6 ${liftCard} ${glass}`;
  protected readonly linked = "relative lg:after:absolute lg:after:top-[41px] lg:after:-right-4 lg:after:h-0.5 lg:after:w-4 lg:after:rounded-full lg:after:bg-[linear-gradient(90deg,#c4b5fd,#7c3aed)] lg:after:content-['']";

  protected optionClass(active: boolean) {
    return `relative z-10 flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-[15px] font-semibold transition-colors duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#5414c9] ${active ? 'text-white' : 'text-ink/80 hover:text-purple-strong'}`;
  }

  protected tierClass(tier: Tier) {
    const base = `flex h-full flex-col rounded-[32px] p-7 transition-[translate,box-shadow,background-color] duration-[380ms] ease-glide ${glass}`;
    return tier.popular
      ? `${base} ${featured} xl:-translate-y-2`
      : `${base} hover:bg-white/60 hover:shadow-[inset_0_1px_0_white,0_0_0_1px_#7c3aed40,0_28px_60px_-22px_#6333be66] motion-safe:hover:-translate-y-1`;
  }
}
