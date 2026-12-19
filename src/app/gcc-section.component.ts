import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CheckPillsComponent } from './check-pills.component';
import { gcc } from './content/home';
import { IconComponent } from './icon.component';
import { RevealDirective } from './reveal.directive';
import { SectionHeaderComponent } from './section-header.component';
import { glass, iconTile } from './ui';

/** GCC / Saudi fit: copy on the left, the supported commercial workflows as pills in a glass panel on the right. */
@Component({
  selector: 'app-gcc-section',
  imports: [CheckPillsComponent, IconComponent, RevealDirective, SectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative block' },
  template: `
    <section aria-labelledby="gcc-title" class="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 pt-32 sm:px-8 lg:grid-cols-[1fr_1.1fr] xl:pt-40">
      <app-section-header headingId="gcc-title" align="left" [eyebrow]="eyebrow()" [title]="gcc.title" [accent]="gcc.accent" [lead]="gcc.lead" />
      <div class="relative" [appReveal]="120">
        <div aria-hidden="true" class="absolute -inset-10 -z-10 bg-[radial-gradient(closest-side,#c4a6ff66,transparent)] blur-2xl"></div>
        <div [class]="'relative rounded-[32px] p-7 sm:p-9 ' + glass">
          <div class="flex items-center gap-4">
            <span [class]="iconTile"><svg appIcon="globe" class="size-6"></svg></span>
            <p class="text-[17px] font-semibold tracking-[-.02em]">Ready for GCC commercial workflows</p>
          </div>
          <app-check-pills class="mt-7" [items]="gcc.items" [center]="false" />
        </div>
      </div>
    </section>
  `,
})
export class GccSectionComponent {
  readonly eyebrow = input('Built For GCC Trading Businesses');
  protected readonly gcc = gcc;
  protected readonly glass = glass;
  protected readonly iconTile = iconTile;
}
