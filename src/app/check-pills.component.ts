import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconComponent } from './icon.component';
import { RevealDirective } from './reveal.directive';
import { checkDot, glassPill } from './ui';

/** A wrapping list of glass pills, each led by a check (or another icon) in a lilac circle. */
@Component({
  selector: 'app-check-pills',
  imports: [IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <ul [class]="'flex flex-wrap gap-3 ' + (center() ? 'justify-center' : '')">
      @for (item of items(); track item; let i = $index) {
        <li [class]="glassPill" [appReveal]="stagger() ? (i % 6) * 50 : 0">
          <span [class]="checkDot"><svg [appIcon]="icon()" class="size-3.5"></svg></span>{{ item }}
        </li>
      }
    </ul>
  `,
})
export class CheckPillsComponent {
  readonly items = input.required<string[]>();
  readonly center = input(true);
  readonly icon = input('check');
  readonly stagger = input(true);

  protected readonly glassPill = glassPill;
  protected readonly checkDot = checkDot;
}
