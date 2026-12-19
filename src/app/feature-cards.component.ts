import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Capability, capabilities } from './data';
import { PanelService } from './panel.service';
import { IconComponent } from './icon.component';
import { WireGlobeComponent } from './wire-globe.component';
import { depth, glass, press } from './ui';

// Cards sit just outside the rim: the sphere radius is 36% of the frame, pushed out by RIM.
const SPHERE = 36, RIM = 1.08;

/**
 * The globe rising from the bottom of the hero, with the capability cards placed along its rim (xl and up)
 * or stacked below it (smaller screens).
 *
 * Shared geometry (CSS variables on the host):
 *   --r     sphere radius
 *   --frame square box the globe is drawn in (sphere = 36% of it)
 *   --gap   space between the top of the stage and the top of the sphere
 */
@Component({
  selector: 'app-feature-cards',
  imports: [IconComponent, WireGlobeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'relative mt-6 flex grow flex-col [--gap:28px] [--r:min(62vw,46svh,420px)] [--frame:calc(var(--r)/0.36)] xl:mt-2 xl:[--gap:56px] xl:[--r:min(40vw,60svh,640px)]',
  },
  template: `
    <section aria-label="Platform capabilities" class="relative grow min-h-[calc(var(--gap)_+_var(--r)*0.62)] xl:min-h-[calc(var(--gap)_+_var(--r)*0.5_+_48px)]">
      <!-- Globe layer: reaches --lift above the stage so the glow isn't cut, and fades to transparent over the stage's last 180px -->
      <div class="pointer-events-none absolute inset-x-0 bottom-0 top-[calc(var(--lift)*-1)] [--lift:320px] [mask-image:linear-gradient(to_top,transparent,#000_180px)]"><app-wire-globe /></div>
    </section>

    <!-- Below xl: a stacked grid after the globe. From xl: a layer the size of the globe frame, cards on the rim. -->
    <ul class="relative z-10 mx-auto grid w-full max-w-[430px] gap-4 px-6 pt-4 pb-16 sm:max-w-[760px] sm:grid-cols-2 sm:gap-5 sm:px-8 xl:absolute xl:top-[calc(var(--gap)_-_var(--frame)*0.14)] xl:left-1/2 xl:block xl:size-[var(--frame)] xl:max-w-none xl:-translate-x-1/2 xl:p-0 xl:pointer-events-none" [style.transform]="offset">
      @for (card of cards; track card.title) {
        <li class="xl:pointer-events-auto xl:absolute xl:w-[clamp(256px,18vw,292px)] xl:-translate-x-1/2 xl:-translate-y-1/2" [style.left]="left(card)" [style.top]="top(card)">
          <button type="button" (click)="panels.open({ state: { kind: 'detail', item: card }, trigger: $any($event.currentTarget) })" [class]="cardClass">
            <span class="grid size-11 shrink-0 place-items-center rounded-[14px] border border-white/80 bg-[linear-gradient(145deg,#fdf8ff,#e6d6fd_70%,#d6cafc)] text-[#6d28d9] shadow-[inset_0_1px_2px_#fff,0_4px_12px_-4px_#7045bc40] transition-[scale] duration-[380ms] ease-spring motion-safe:group-hover:scale-[1.06]">
              <svg [appIcon]="card.icon" class="size-[22px]"></svg>
            </span>
            <span class="min-w-0">
              <strong class="block text-[15px] leading-tight font-semibold tracking-[-.02em]">{{ card.title }}</strong>
              <span class="mt-0.5 block text-[13px] leading-snug text-ink-muted">{{ card.description }}</span>
            </span>
          </button>
        </li>
      }
    </ul>
  `,
})
export class FeatureCardsComponent {
  protected readonly panels = inject(PanelService);
  protected readonly cards = capabilities;
  protected readonly offset = depth(-10, -7);
  protected readonly cardClass = `group flex min-h-[72px] w-full items-center gap-3.5 rounded-[22px] py-3 pr-4 pl-3 text-left hover:bg-white/60 hover:shadow-[inset_0_1px_0_white,0_0_0_1px_#7c3aed55,0_24px_50px_-18px_#6333be55] motion-safe:hover:-translate-y-1 motion-safe:active:translate-y-0 ${glass} ${press}`;

  // Polar position on the rim, as a share of the square frame. left/top only take effect where the li is positioned (xl).
  protected left(card: Capability) {
    return `${(50 + Math.sin((card.angle * Math.PI) / 180) * SPHERE * RIM).toFixed(2)}%`;
  }

  protected top(card: Capability) {
    return `${(50 - Math.cos((card.angle * Math.PI) / 180) * SPHERE * RIM).toFixed(2)}%`;
  }
}
