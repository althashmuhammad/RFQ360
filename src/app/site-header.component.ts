import { ChangeDetectionStrategy, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { navLinks } from './content/site';
import { IconComponent } from './icon.component';
import { LogoComponent } from './logo.component';
import { PanelService } from './panel.service';
import { frostedMenu, glass, menuGlide, menuPose, press, purpleButton } from './ui';

@Component({
  selector: 'app-site-header',
  imports: [IconComponent, LogoComponent, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'relative z-20 mx-auto mt-4 block w-[calc(100%-2rem)] max-w-[1200px] sm:mt-6',
    '(document:pointerdown)': 'outside($event)',
    '(document:keydown.escape)': 'escape()',
  },
  template: `
    <header [class]="'flex h-16 items-center justify-between gap-3 rounded-full pr-3 pl-5 sm:pl-6 ' + glass">
      <a routerLink="/" aria-label="RFQ360 Pro home" (click)="close()" class="inline-flex min-h-11 shrink-0 items-center rounded-full"><app-logo /></a>
      <nav aria-label="Main navigation" class="hidden items-center gap-1 xl:flex">
        @for (link of links; track link.path) {
          <a [routerLink]="link.path" routerLinkActive="!text-purple-strong" [routerLinkActiveOptions]="{ exact: !!link.exact }" ariaCurrentWhenActive="page" [class]="'flex min-h-11 items-center rounded-full px-3 text-[15px] font-medium text-ink/80 hover:text-purple-strong ' + press">{{ link.label }}</a>
        }
      </nav>
      <div class="hidden shrink-0 items-center gap-2 xl:flex">
        <button type="button" (click)="login($event)" [class]="'h-10 rounded-full border border-[#7c3aed]/25 bg-white/55 px-6 text-[15px] font-medium text-ink/85 shadow-[inset_0_1px_0_#fff,0_6px_18px_-10px_#5e35b466] backdrop-blur-xl hover:border-[#7c3aed]/45 hover:bg-white/80 hover:text-ink ' + press">Login</button>
        <a routerLink="/contact" [class]="purpleButton + ' h-10 min-h-10 px-5 text-[15px]'">Book a Demo</a>
      </div>
      <button #mobileTrigger type="button" [attr.aria-label]="mobileOpen() ? 'Close navigation' : 'Open navigation'" [attr.aria-expanded]="mobileOpen()" aria-controls="mobile-nav" (click)="mobileOpen.set(!mobileOpen())" [class]="'grid size-11 place-items-center rounded-full border border-white bg-white/45 text-purple-strong xl:hidden ' + press">
        <svg appIcon="menu" [class]="'col-start-1 row-start-1 size-5 transition-[opacity,rotate] duration-[340ms] ease-glide ' + (mobileOpen() ? 'opacity-0 motion-safe:rotate-45' : 'opacity-100')"></svg>
        <svg appIcon="close" [class]="'col-start-1 row-start-1 size-5 transition-[opacity,rotate] duration-[340ms] ease-glide ' + (mobileOpen() ? 'opacity-100' : 'opacity-0 motion-safe:-rotate-45')"></svg>
      </button>
      <nav aria-label="Mobile navigation" id="mobile-nav" [attr.inert]="mobileOpen() ? null : ''" [class]="'absolute top-full right-0 left-0 mt-3 max-h-[70svh] overflow-y-auto overscroll-contain rounded-[28px] p-3 xl:hidden ' + frostedMenu + ' ' + menuGlide + ' ' + menuPose(mobileOpen())">
        @for (link of links; track link.path) {
          <a [routerLink]="link.path" (click)="close()" routerLinkActive="bg-white text-purple-strong" [routerLinkActiveOptions]="{ exact: !!link.exact }" ariaCurrentWhenActive="page" class="flex min-h-11 items-center rounded-full px-4 font-medium hover:bg-white">{{ link.label }}</a>
        }
        <div class="mt-2 flex flex-wrap gap-2 border-t border-[#e9deff] p-2">
          <button type="button" (click)="login($event)" class="min-h-11 rounded-full border border-[#7c3aed]/25 bg-white px-6 font-medium shadow-[inset_0_1px_0_#fff,0_6px_18px_-10px_#5e35b466]">Login</button>
          <a routerLink="/contact" (click)="close()" [class]="purpleButton + ' px-6'">Book a Demo</a>
        </div>
      </nav>
    </header>
  `,
})
export class SiteHeaderComponent {
  protected readonly links = navLinks;
  protected readonly glass = glass;
  protected readonly press = press;
  protected readonly purpleButton = purpleButton;
  protected readonly frostedMenu = frostedMenu;
  protected readonly menuGlide = menuGlide;
  protected readonly menuPose = menuPose;

  protected readonly mobileOpen = signal(false);
  private readonly panels = inject(PanelService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly mobileTrigger = viewChild.required<ElementRef<HTMLButtonElement>>('mobileTrigger');

  /** Focus returns to whatever opened the dialog: the menu button if the mobile sheet was open. */
  protected login(event: Event) {
    const trigger = this.mobileOpen() ? this.mobileTrigger().nativeElement : (event.currentTarget as HTMLElement);
    this.close();
    this.panels.open({ state: { kind: 'login' }, trigger });
  }

  protected close() {
    this.mobileOpen.set(false);
  }

  protected outside(event: PointerEvent) {
    if (event.target instanceof Node && !this.host.contains(event.target)) this.close();
  }

  protected escape() {
    if (document.querySelector('dialog[open]') || !this.mobileOpen()) return;
    this.mobileOpen.set(false);
    this.mobileTrigger().nativeElement.focus();
  }
}
