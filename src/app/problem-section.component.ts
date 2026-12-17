import { ChangeDetectionStrategy, Component } from '@angular/core';
import { problem } from './data';
import { IconComponent } from './icon.component';
import { RevealDirective } from './reveal.directive';
import { accentText, eyebrow, glass, glassPill, iconTile, sectionTitle } from './ui';

/** "The Problem": why spreadsheets and email fail, with a "Sound familiar?" callout. */
@Component({
  selector: 'app-problem-section',
  imports: [IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative block' },
  template: `
    <section aria-labelledby="problem-title" class="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 pt-28 sm:px-8 lg:grid-cols-[1.15fr_1fr] xl:pt-36">
      <div appReveal>
        <p [class]="'mb-5 ' + eyebrow"><span class="size-1.5 rounded-full bg-[#7c3aed] shadow-[0_0_0_3px_#7c3aed26]"></span>The Problem</p>
        <h2 id="problem-title" [class]="sectionTitle">
          Stop Managing RFQs Through Excel, Email and <span [class]="accentText">Disconnected Systems</span>
        </h2>
        <p class="mt-6 max-w-[54ch] text-[17px] leading-relaxed text-ink-muted">
          Managing complex RFQs often means working across emails, spreadsheets, supplier quotations and manual calculations.
        </p>
        <p class="mt-4 max-w-[54ch] text-[17px] leading-relaxed font-semibold text-ink">RFQ360 Pro brings the complete process into one connected platform.</p>
        <ul class="mt-8 flex flex-wrap gap-3">
          @for (benefit of problem.benefits; track benefit) {
            <li [class]="glassPill">
              <span class="grid size-6 place-items-center rounded-full bg-[#ede4ff] text-[#6d28d9]"><svg appIcon="check" class="size-3.5"></svg></span>{{ benefit }}
            </li>
          }
        </ul>
      </div>

      <div class="relative" [appReveal]="120">
        <div aria-hidden="true" class="absolute -inset-10 -z-10 bg-[radial-gradient(closest-side,#c4a6ff66,transparent)] blur-2xl"></div>
        <figure [class]="'relative overflow-hidden rounded-[28px] p-8 sm:p-10 ' + glass">
          <span aria-hidden="true" class="absolute inset-y-6 left-0 w-[3px] rounded-full bg-[linear-gradient(180deg,#a78bfa,#7c3aed_50%,#9333ea)]"></span>
          <span [class]="iconTile"><svg appIcon="chat" class="size-6"></svg></span>
          <figcaption class="mt-6 text-[19px] font-semibold tracking-[-.02em]">{{ problem.callout.title }}</figcaption>
          <blockquote class="mt-3 text-[16px] leading-relaxed text-ink-muted">{{ problem.callout.text }}</blockquote>
        </figure>
      </div>
    </section>
  `,
})
export class ProblemSectionComponent {
  protected readonly problem = problem;
  protected readonly eyebrow = eyebrow;
  protected readonly sectionTitle = sectionTitle;
  protected readonly accentText = accentText;
  protected readonly glassPill = glassPill;
  protected readonly iconTile = iconTile;
  protected readonly glass = glass;
}
