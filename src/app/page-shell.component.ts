import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ParallaxDirective } from './parallax.directive';
import { SiteHeaderComponent } from './site-header.component';

/** The lavender, rounded-bottom top band of every page: ambient gradients, parallax, header, then the page's hero. */
@Component({
  selector: 'app-page-shell',
  imports: [ParallaxDirective, SiteHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'contents' },
  template: `
    <main appParallax id="top" [class]="'relative isolate flex flex-col overflow-hidden rounded-b-[clamp(36px,5vw,80px)] border-b border-white bg-[#F8F5FF] ' + (compact() ? 'pb-20 sm:pb-24' : 'min-h-svh')">
      <div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-hidden">
        <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,#fdfbff_0%,transparent_58%),radial-gradient(ellipse_at_85%_0%,#d9d2fd_0%,transparent_50%),radial-gradient(ellipse_at_12%_4%,#ebe1fc_0%,transparent_52%),linear-gradient(170deg,#f5f0fd,#f3f1ff_50%,#e6defa_80%,#efeeff)]"></div>
        <div class="absolute inset-0 animate-[ambient_11s_ease-in-out_infinite_alternate] bg-[radial-gradient(ellipse_at_50%_88%,#d9c3fd88,transparent_55%),radial-gradient(ellipse_at_95%_60%,#d6cffc88,transparent_45%),radial-gradient(ellipse_at_6%_55%,#f1e6ff,transparent_35%)]"></div>
      </div>
      <app-site-header />
      <ng-content />
    </main>
  `,
})
export class PageShellComponent {
  /** Subpages: height follows the content instead of filling the viewport. */
  readonly compact = input(false);
}
