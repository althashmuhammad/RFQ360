import { Injectable, signal } from '@angular/core';
import { DialogState, OpenRequest } from './data';

/** App-wide state for the single detail / demo / login dialog, so any page or section can open it. */
@Injectable({ providedIn: 'root' })
export class PanelService {
  readonly panel = signal<DialogState | null>(null);
  readonly focusArea = signal('');
  readonly preview = signal(false);
  readonly trigger = signal<HTMLElement | null>(null);

  open({ state, trigger }: OpenRequest) {
    this.trigger.set(trigger);
    this.preview.set(false);
    this.focusArea.set('');
    this.panel.set(state);
  }
}
