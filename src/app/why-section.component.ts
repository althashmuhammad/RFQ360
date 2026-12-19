import { ChangeDetectionStrategy, Component } from '@angular/core';
import { why } from './content/home';
import { IconComponent } from './icon.component';
import { RevealDirective } from './reveal.directive';
import { SectionHeaderComponent } from './section-header.component';
import { glassCard, iconTile } from './ui';

/** "Why RFQ360 Pro?": eight benefit cards, four per row on desktop. */
@Component({
  selector: 'app-why-section',
  imports: [IconComponent, RevealDirective, SectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative block' },
  template: `
    <section aria-labelledby="why-title" class="mx-auto w-full max-w-6xl px-6 pt-32 sm:px-8 xl:pt-40">
      <app-section-header headingId="why-title" [eyebrow]="why.eyebrow" [title]="why.title" [accent]="why.accent" [lead]="why.lead" />
      <ul class="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        @for (item of why.items; track item.title; let i = $index) {
          <li [appReveal]="(i % 4) * 80">
            <article [class]="glassCard">
              <span [class]="iconTile + ' transition-[scale] duration-[380ms] ease-spring motion-safe:group-hover:scale-[1.06]'"><svg [appIcon]="item.icon" class="size-6"></svg></span>
              <h3 class="mt-6 text-[17px] leading-snug font-semibold tracking-[-.02em]">{{ item.title }}</h3>
              <p class="mt-2 text-[15px] leading-relaxed text-ink-muted">{{ item.detail }}</p>
            </article>
          </li>
        }
      </ul>
    </section>
  `,
})
export class WhySectionComponent {
  protected readonly why = why;
  protected readonly glassCard = glassCard;
  protected readonly iconTile = iconTile;
}
