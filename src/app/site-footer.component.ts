import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { brand, footerColumns } from './content/site';
import { LogoComponent } from './logo.component';

@Component({
  selector: 'app-site-footer',
  imports: [LogoComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <footer class="mx-auto mt-28 w-full max-w-6xl px-6 pb-10 sm:px-8">
      <div class="grid gap-12 border-t border-[#e4d8fb] pt-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <a routerLink="/" aria-label="RFQ360 Pro home" class="inline-flex min-h-11 items-center"><app-logo /></a>
          <p class="mt-4 max-w-[30ch] text-[15px] leading-relaxed text-ink-muted">{{ brand.line }}</p>
        </div>
        @for (column of columns; track column.title) {
          <nav [attr.aria-label]="column.title">
            <h2 class="text-[13px] font-semibold tracking-[.12em] text-ink-muted uppercase">{{ column.title }}</h2>
            <ul class="mt-4 space-y-1">
              @for (link of column.links; track link.label) {
                <li><a [routerLink]="link.path" [fragment]="link.fragment" class="inline-flex min-h-10 items-center text-[15px] font-medium text-ink/80 transition-colors hover:text-purple-strong">{{ link.label }}</a></li>
              }
            </ul>
          </nav>
        }
      </div>
      <p class="mt-14 border-t border-[#e4d8fb] pt-8 text-center text-[13px] text-ink-muted">{{ brand.copyright }}</p>
    </footer>
  `,
})
export class SiteFooterComponent {
  protected readonly columns = footerColumns;
  protected readonly brand = brand;
}
