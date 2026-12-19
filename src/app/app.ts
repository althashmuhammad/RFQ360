import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CtaSectionComponent } from './cta-section.component';
import { PanelDialogComponent } from './panel-dialog.component';
import { SiteFooterComponent } from './site-footer.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PanelDialogComponent, CtaSectionComponent, SiteFooterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <router-outlet />
    <app-cta-section />
    <app-site-footer />
    <app-panel-dialog />
  `,
})
export class App {}
