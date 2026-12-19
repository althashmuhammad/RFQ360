import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { cta } from './content/site';
import { LiquidButtonComponent } from './liquid-button.component';
import { RevealDirective } from './reveal.directive';
import { accentText, glass, glassButton, sectionTitle } from './ui';

/** Closing call to action shown above the footer on every page. */
@Component({
  selector: 'app-cta-section',
  imports: [LiquidButtonComponent, RevealDirective, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative block' },
  template: `
    <section aria-labelledby="cta-title" class="mx-auto w-full max-w-6xl px-6 pt-32 sm:px-8 xl:pt-40">
      <div [class]="'relative overflow-hidden rounded-[clamp(32px,4vw,48px)] px-6 py-16 text-center sm:px-12 sm:py-20 ' + glass" appReveal>
        <div aria-hidden="true" class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_120%,#c4a6ff80,transparent_60%),radial-gradient(ellipse_at_0%_0%,#efe6ff,transparent_45%),radial-gradient(ellipse_at_100%_0%,#e2d9ff,transparent_45%)]"></div>
        <h2 id="cta-title" [class]="'mx-auto max-w-[24ch] ' + sectionTitle">{{ cta.title }} <span [class]="accentText">{{ cta.accent }}</span></h2>
        <p class="mx-auto mt-5 max-w-[52ch] text-[17px] leading-relaxed text-ink-muted">{{ cta.text }}</p>
        <p class="mt-5 text-[15px] font-semibold tracking-[-.01em]">RFQ360 Pro — <span [class]="accentText">{{ cta.tagline }}</span></p>
        <div class="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a appLiquid routerLink="/contact">Book a Demo</a>
          <a routerLink="/pricing" [class]="glassButton + ' h-14 px-8'">View Pricing</a>
        </div>
        <a routerLink="/contact" class="mt-6 inline-flex min-h-11 items-center rounded-full px-3 text-[15px] font-semibold text-purple-strong underline-offset-4 hover:underline">Contact Sales</a>
      </div>
    </section>
  `,
})
export class CtaSectionComponent {
  protected readonly cta = cta;
  protected readonly glass = glass;
  protected readonly glassButton = glassButton;
  protected readonly sectionTitle = sectionTitle;
  protected readonly accentText = accentText;
}
