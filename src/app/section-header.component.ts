import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RevealDirective } from './reveal.directive';
import { accentText, eyebrow, sectionTitle } from './ui';

/** Eyebrow pill + section title (with an optional purple accent ending) + optional lead, as every section opens. */
@Component({
  selector: 'app-section-header',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <header [class]="align() === 'center' ? 'text-center' : ''" appReveal>
      @if (eyebrow()) {
        <p [class]="(align() === 'center' ? 'mx-auto ' : '') + 'mb-5 ' + eyebrowClass">
          <span class="size-1.5 rounded-full bg-[#7c3aed] shadow-[0_0_0_3px_#7c3aed26]"></span>{{ eyebrow() }}
        </p>
      }
      <h2 [id]="headingId()" [class]="(align() === 'center' ? 'mx-auto ' : '') + 'max-w-[24ch] ' + sectionTitle">
        {{ title() }}@if (accent()) {<span [class]="accentText"> {{ accent() }}</span>}
      </h2>
      @if (lead()) {
        <p [class]="(align() === 'center' ? 'mx-auto ' : '') + 'mt-5 max-w-[60ch] text-[17px] leading-relaxed text-ink-muted'">{{ lead() }}</p>
      }
    </header>
  `,
})
export class SectionHeaderComponent {
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly accent = input('');
  readonly lead = input('');
  readonly headingId = input<string | null>(null);
  readonly align = input<'center' | 'left'>('center');

  protected readonly eyebrowClass = eyebrow;
  protected readonly sectionTitle = sectionTitle;
  protected readonly accentText = accentText;
}
