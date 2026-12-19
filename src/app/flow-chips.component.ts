import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** A process line: small glass chips joined by short purple connectors, wrapping onto new lines. */
@Component({
  selector: 'app-flow-chips',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <ol [attr.aria-label]="label()" [class]="'flex flex-wrap items-center gap-y-3 ' + (center() ? 'justify-center' : '')">
      @for (step of steps(); track $index; let last = $last) {
        <li class="flex items-center">
          <span [class]="chip">{{ step }}</span>
          @if (!last) {
            <span aria-hidden="true" class="mx-1.5 h-0.5 w-4 rounded-full bg-[linear-gradient(90deg,#c4b5fd,#7c3aed)] sm:w-5"></span>
          }
        </li>
      }
    </ol>
  `,
})
export class FlowChipsComponent {
  readonly steps = input.required<string[]>();
  readonly label = input('Process');
  readonly center = input(true);
  readonly size = input<'sm' | 'md'>('md');

  protected get chip() {
    const sizing = this.size() === 'sm' ? 'px-3 py-1.5 text-[13px]' : 'px-4 py-2 text-[14px]';
    return `inline-flex items-center rounded-full border border-white/80 bg-white/55 font-semibold whitespace-nowrap text-ink/85 shadow-[inset_0_1px_0_#fff,0_6px_16px_-10px_#5e35b466] backdrop-blur-xl ${sizing}`;
  }
}
