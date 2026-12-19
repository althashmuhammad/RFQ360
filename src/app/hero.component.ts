import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LiquidButtonComponent } from './liquid-button.component';
import { PanelService } from './panel.service';
import { depth } from './ui';

@Component({
  selector: 'app-hero',
  imports: [LiquidButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative z-10 block' },
  template: `
    <section aria-labelledby="hero-title" class="mx-auto w-full max-w-7xl px-6 pt-16 text-center sm:px-8 sm:pt-20 xl:max-w-none xl:pt-[clamp(40px,6svh,88px)]" [style.transform]="offset">
      <p class="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/50 px-3.5 py-1.5 text-[13px] font-medium text-ink-muted shadow-[inset_0_1px_0_#fff] backdrop-blur-xl">
        <span class="size-1.5 rounded-full bg-[#7c3aed] shadow-[0_0_0_3px_#7c3aed26]"></span>RFQ, quotation &amp; commercial management
      </p>
      <h1 id="hero-title" class="text-[clamp(40px,4.6vw,64px)] leading-[1.02] font-bold tracking-[-.045em] xl:text-[clamp(40px,4.2vw,64px)] xl:whitespace-nowrap">
        <span class="block xl:inline">Smart Procurement.</span>{{ ' ' }}<span class="block bg-[linear-gradient(175deg,#6d28d9_10%,#9333ea_90%)] bg-clip-text text-transparent xl:inline">Higher Profitability.</span>
      </h1>
      <p class="mx-auto mt-5 max-w-[40ch] text-[clamp(17px,1.4vw,20px)] leading-[1.5] tracking-[-.012em] text-ink-muted">An end-to-end RFQ, quotation and commercial management platform for trading, distribution and industrial supply.</p>
      <div class="mt-6 flex justify-center">
        <button appLiquid (click)="panels.open({ state: { kind: 'demo' }, trigger: $any($event.currentTarget) })">Request a Demo</button>
      </div>
    </section>
  `,
})
export class HeroComponent {
  protected readonly panels = inject(PanelService);
  protected readonly offset = depth(-6, -5);
}
