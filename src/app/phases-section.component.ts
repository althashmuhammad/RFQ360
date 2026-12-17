import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { OpenRequest, Phase, phases } from './data';
import { IconComponent } from './icon.component';
import { LiquidButtonComponent } from './liquid-button.component';
import { RevealDirective } from './reveal.directive';
import { accentText, eyebrow, glass, iconTile, press, sectionTitle } from './ui';

/** "Product Phases": three phase cards (Learn More opens the detail dialog), then the closing Visit Site button. */
@Component({
  selector: 'app-phases-section',
  imports: [IconComponent, LiquidButtonComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative block' },
  template: `
    <section aria-labelledby="phases-title" class="mx-auto w-full max-w-6xl px-6 pt-32 pb-32 sm:px-8 xl:pt-40">
      <header class="text-center" appReveal>
        <p [class]="'mx-auto mb-5 ' + eyebrow"><span class="size-1.5 rounded-full bg-[#7c3aed] shadow-[0_0_0_3px_#7c3aed26]"></span>Product Phases</p>
        <h2 id="phases-title" [class]="sectionTitle">One Platform. <span [class]="accentText">Three Powerful Phases.</span></h2>
        <p class="mt-5 text-[17px] text-ink-muted">RFQ360 Pro grows with your business.</p>
      </header>

      <ul class="mt-16 grid items-stretch gap-5 lg:grid-cols-3">
        @for (phase of phases; track phase.label; let i = $index) {
          <li [appReveal]="i * 90">
            <article [class]="cardClass(phase)">
              <div class="flex items-center justify-between">
                <span class="rounded-full border border-[#7c3aed]/15 bg-[#ede4ff] px-3 py-1 text-[13px] font-semibold text-[#6d28d9]">{{ phase.label }}</span>
                <span [class]="iconTile"><svg [appIcon]="phase.icon" class="size-6"></svg></span>
              </div>
              <h3 class="mt-7 text-[20px] leading-snug font-semibold tracking-[-.02em]">{{ phase.title }}</h3>
              <p [class]="'mt-3 text-[16px] leading-snug font-semibold ' + accentText">{{ phase.tagline }}</p>
              <p class="mt-3 text-[15px] leading-relaxed text-ink-muted">{{ phase.detail }}</p>
              <div class="mt-auto pt-8">
                <button type="button" (click)="learnMore(phase, $event)" [class]="learnClass">
                  Learn More<span class="sr-only"> about {{ phase.title }}</span>
                </button>
              </div>
            </article>
          </li>
        }
      </ul>

      <div class="mt-24 flex justify-center" appReveal>
        <a appLiquid [span]="380" href="https://rfq360pro.com" target="_blank" rel="noopener">Visit Site (rfq360pro.com)</a>
      </div>
    </section>
  `,
})
export class PhasesSectionComponent {
  readonly open = output<OpenRequest>();
  protected readonly phases = phases;
  protected readonly eyebrow = eyebrow;
  protected readonly sectionTitle = sectionTitle;
  protected readonly accentText = accentText;
  protected readonly iconTile = iconTile;
  protected readonly learnClass = `h-12 w-full rounded-full border border-[#7c3aed]/25 bg-white/60 text-[15px] font-semibold text-ink shadow-[inset_0_1px_0_#fff,0_6px_18px_-10px_#5e35b466] backdrop-blur-xl hover:border-[#7c3aed]/45 hover:bg-white/90 hover:text-[#6d28d9] ${press}`;

  protected cardClass(phase: Phase) {
    const base = `flex h-full flex-col rounded-[32px] p-8 transition-[translate,box-shadow,background-color] duration-[380ms] ease-glide ${glass}`;
    return phase.featured
      ? `${base} bg-white/70 shadow-[inset_0_1px_0_white,0_0_0_1.5px_#7c3aed59,0_30px_70px_-24px_#6d28d980] lg:-translate-y-2`
      : `${base} hover:bg-white/60 hover:shadow-[inset_0_1px_0_white,0_0_0_1px_#7c3aed40,0_28px_60px_-22px_#6333be66] motion-safe:hover:-translate-y-1`;
  }

  protected learnMore(phase: Phase, event: Event) {
    this.open.emit({
      state: { kind: 'detail', item: { title: phase.title, detail: `${phase.tagline}. ${phase.detail}` } },
      trigger: event.currentTarget as HTMLElement,
    });
  }
}
