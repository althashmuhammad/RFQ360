import { ChangeDetectionStrategy, Component, effect, ElementRef, inject, viewChild } from '@angular/core';
import { DialogState, features } from './data';
import { IconComponent } from './icon.component';
import { PanelService } from './panel.service';
import { frostedMenu, press, purpleButton } from './ui';

@Component({
  selector: 'app-panel-dialog',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dialog #dialog aria-labelledby="panel-title" (close)="trigger()?.focus()" (click)="$event.target === $event.currentTarget && close()" [class]="dialogClass">
      @if (panel(); as current) {
        <div class="relative p-6 sm:p-8">
          <button type="button" aria-label="Close dialog" (click)="close()" [class]="'absolute top-3 right-3 grid size-11 place-items-center rounded-full border border-white bg-[#eee3ff] text-purple-strong hover:bg-[#e6d6ff] ' + press"><svg appIcon="close" class="size-5"></svg></button>
          <h2 #title tabindex="-1" id="panel-title" class="mt-2 pr-10 text-2xl leading-tight font-bold tracking-[-.03em]">{{ heading(current) }}</h2>
          @switch (current.kind) {
            @case ('detail') {
              @if (current.kind === 'detail') {
                <p class="mt-3 text-ink-muted">{{ current.item.detail }}</p>
                <button type="button" [class]="purpleButton + ' mt-6 px-5'" (click)="requestFrom(current.item.title)">Request a Demo <svg appIcon="arrow" class="size-5"></svg></button>
              }
            }
            @case ('login') {
              <p class="mt-3 text-ink-muted">Login isn’t connected in this preview. Use your organization’s RFQ360 Pro workspace to sign in.</p>
            }
            @case ('demo') {
              @if (preview()) {
                <p class="mt-3 text-ink-muted">Selected: <strong class="text-ink">{{ focusArea() }}</strong>. This is a preview only; no request was sent.</p>
                <button type="button" class="mt-4 min-h-11 rounded-full px-3 font-semibold text-purple-strong hover:bg-[#eee3ff]" (click)="preview.set(false)">Change selection</button>
              } @else {
                <form (submit)="$event.preventDefault(); preview.set(true)" class="mt-4 space-y-4">
                  <p class="text-ink-muted">Choose what you’d like to cover. This preview won’t send a request.</p>
                  <label class="block text-sm font-semibold">Demo focus
                    <select required [value]="focusArea()" (change)="focusArea.set($any($event.target).value)" class="mt-2 block min-h-11 w-full rounded-xl border border-[#a890d1] bg-white px-3 py-2 text-base font-normal text-ink">
                      <option value="" [selected]="focusArea() === ''">Choose an option</option>
                      @for (feature of features; track feature.title) {
                        <option [value]="feature.title" [selected]="focusArea() === feature.title">{{ feature.title }}</option>
                      }
                    </select>
                  </label>
                  <button type="submit" [class]="purpleButton + ' px-5'">Preview request <svg appIcon="arrow" class="size-5"></svg></button>
                </form>
              }
            }
          }
        </div>
      }
    </dialog>
  `,
})
export class PanelDialogComponent {
  private readonly panels = inject(PanelService);
  protected readonly panel = this.panels.panel;
  protected readonly trigger = this.panels.trigger;
  protected readonly focusArea = this.panels.focusArea;
  protected readonly preview = this.panels.preview;

  protected readonly features = features;
  protected readonly press = press;
  protected readonly purpleButton = purpleButton;
  protected readonly dialogClass = `fixed inset-0 m-auto max-h-[calc(100svh-32px)] w-[calc(100%-32px)] max-w-[480px] overflow-y-auto rounded-[30px] p-0 text-ink opacity-0 transition-[opacity,translate,scale,display,overlay] [transition-behavior:allow-discrete] duration-[360ms] ease-glide open:opacity-100 starting:open:opacity-0 motion-safe:translate-y-3 motion-safe:scale-[.965] motion-safe:open:translate-y-0 motion-safe:open:scale-100 motion-safe:starting:open:translate-y-3 motion-safe:starting:open:scale-[.965] backdrop:bg-[#21113655] backdrop:opacity-0 backdrop:backdrop-blur-sm backdrop:transition-[opacity,display,overlay] backdrop:[transition-behavior:allow-discrete] backdrop:duration-[360ms] backdrop:ease-glide open:backdrop:opacity-100 starting:open:backdrop:opacity-0 ${frostedMenu}`;

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly title = viewChild<ElementRef<HTMLHeadingElement>>('title');

  constructor() {
    // Open the modal and move focus to its title whenever the panel or its step changes.
    effect(() => {
      const panel = this.panel();
      this.preview();
      const title = this.title();
      const dialog = this.dialog().nativeElement;
      if (!panel) return;
      if (!dialog.open) dialog.showModal();
      title?.nativeElement.focus();
    });
  }

  protected heading(panel: DialogState) {
    if (panel.kind === 'detail') return panel.item.title;
    if (panel.kind === 'login') return 'Login';
    return this.preview() ? 'Your demo focus' : 'Request a Demo';
  }

  protected requestFrom(title: string) {
    this.focusArea.set(features.some((feature) => feature.title === title) ? title : '');
    this.panel.set({ kind: 'demo' });
  }

  close() {
    this.dialog().nativeElement.close();
  }
}
