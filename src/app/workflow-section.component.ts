import { ChangeDetectionStrategy, Component } from '@angular/core';
import { workflow } from './data';
import { RevealDirective } from './reveal.directive';
import { accentText, eyebrow, glass, liftCard, sectionTitle } from './ui';

/** "Complete Workflow": the ten steps from request to revenue, two rows of five on desktop. */
@Component({
  selector: 'app-workflow-section',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative block' },
  template: `
    <section aria-labelledby="workflow-title" class="mx-auto w-full max-w-6xl px-6 pt-32 sm:px-8 xl:pt-40">
      <header class="text-center" appReveal>
        <p [class]="'mx-auto mb-5 ' + eyebrow"><span class="size-1.5 rounded-full bg-[#7c3aed] shadow-[0_0_0_3px_#7c3aed26]"></span>Complete Workflow</p>
        <h2 id="workflow-title" [class]="sectionTitle">From Request to <span [class]="accentText">Revenue</span></h2>
      </header>

      <ol class="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        @for (step of workflow; track $index; let i = $index) {
          <li [class]="i % 5 < 4 ? linked : 'relative'" [appReveal]="(i % 5) * 70">
            <article [class]="cardClass">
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
export class WorkflowSectionComponent {
  protected readonly workflow = workflow;
  protected readonly eyebrow = eyebrow;
  protected readonly sectionTitle = sectionTitle;
  protected readonly accentText = accentText;
  // A short purple link in the gap to the next card on the same desktop row, at badge height.
  protected readonly linked = "relative lg:after:absolute lg:after:top-[41px] lg:after:-right-4 lg:after:h-0.5 lg:after:w-4 lg:after:rounded-full lg:after:bg-[linear-gradient(90deg,#c4b5fd,#7c3aed)] lg:after:content-['']";
  protected readonly cardClass = `h-full rounded-[24px] p-6 ${liftCard} ${glass}`;
}
