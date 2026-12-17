import { ChangeDetectionStrategy, Component, ElementRef, inject, output, signal, viewChild } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { DialogState, NavGroup, OpenRequest, navigation, news } from './data';
import { IconComponent } from './icon.component';
import { frostedMenu, glass, menuGlide, menuPose, press } from './ui';

@Component({
  selector: 'app-site-header',
  imports: [NgTemplateOutlet, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'relative z-20 mx-auto mt-4 block w-[calc(100%-2rem)] max-w-[1200px] sm:mt-6',
    '(document:pointerdown)': 'outside($event)',
    '(document:keydown.escape)': 'escape()',
  },
  template: `
    <ng-template #dropdown let-group let-mobile="mobile">
      <div class="relative">
        <button type="button" [attr.aria-expanded]="isOpen(group, mobile)" [attr.aria-controls]="menuId(group, mobile)" (click)="toggle(group, mobile, $event)" [class]="triggerClass(group, mobile)">
          {{ group.label }}<svg appIcon="chevron" [class]="'size-3.5 opacity-70 transition-[rotate] duration-[340ms] ease-glide' + (isOpen(group, mobile) ? ' rotate-180' : '')"></svg>
        </button>
        <div [id]="menuId(group, mobile)" [attr.inert]="isOpen(group, mobile) ? null : ''" [class]="panelClass(group, mobile)">
          <div [class]="mobile ? 'min-h-0 overflow-hidden' : ''">
            <ul [class]="mobile ? 'space-y-1 px-2 pt-1 pb-2' : 'p-2'">
              @for (item of group.items; track item.title) {
                <li><button type="button" (click)="emit({ kind: 'detail', item }, $event)" [class]="'min-h-11 w-full rounded-2xl px-3 py-2 text-left text-sm font-medium hover:bg-[#eae0ff] hover:text-purple-strong ' + press">{{ item.title }}</button></li>
              }
            </ul>
          </div>
        </div>
      </div>
    </ng-template>

    <header [class]="'flex h-16 items-center justify-between gap-3 rounded-full pr-4 pl-5 sm:pl-6 ' + glass">
      <a href="#top" aria-label="RFQ360 Pro home" (click)="closeAll()" class="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full">
        <svg viewBox="0 0 58 46" class="h-7 w-9" fill="none" aria-hidden="true">
          <defs><linearGradient id="logoPurple" x1="0" x2=".55" y1="0" y2="1"><stop stop-color="#bf63fa" /><stop offset="1" stop-color="#5421d9" /></linearGradient></defs>
          <circle cx="29" cy="23" r="18" stroke="url(#logoPurple)" stroke-width="3" />
          <path d="M47 15c6-.1 8.8 1.8 7.2 4.4-2.5 4.3-14.8 10.1-28.2 12.9C13 35.1 4 34.1 3 30.6c-.5-1.7 1.6-3.8 5.3-5.9" stroke="#f0e6ff" stroke-width="6" />
          <path d="M47 15c6-.1 8.8 1.8 7.2 4.4-2.5 4.3-14.8 10.1-28.2 12.9C13 35.1 4 34.1 3 30.6c-.5-1.7 1.6-3.8 5.3-5.9" stroke="url(#logoPurple)" stroke-width="2.8" stroke-linecap="round" />
        </svg>
        <span class="text-[19px] leading-none font-bold tracking-[-.04em]">RFQ360</span>
        <span class="self-start rounded-full bg-[linear-gradient(#8c46ea,#5814c5)] px-1.5 py-px text-[10px] leading-tight font-bold tracking-wide text-white shadow-[0_3px_8px_#7443d34d]">PRO</span>
      </a>
      <nav aria-label="Main navigation" class="hidden items-center gap-6 xl:flex">
        @for (group of navigation; track group.label) {
          <ng-container *ngTemplateOutlet="dropdown; context: { $implicit: group, mobile: false }" />
        }
        <button type="button" (click)="emit({ kind: 'detail', item: news }, $event)" class="min-h-11 rounded-full px-2 text-[15px] font-medium text-ink/80 transition hover:text-purple-strong">{{ news.title }}</button>
      </nav>
      <div class="hidden shrink-0 items-center gap-2 xl:flex">
        <button type="button" (click)="emit({ kind: 'login' }, $event)" [class]="'h-10 rounded-full border border-[#7c3aed]/25 bg-white/55 px-6 text-[15px] font-medium text-ink/85 shadow-[inset_0_1px_0_#fff,0_6px_18px_-10px_#5e35b466] backdrop-blur-xl hover:border-[#7c3aed]/45 hover:bg-white/80 hover:text-ink ' + press">Login</button>
      </div>
      <button #mobileTrigger type="button" [attr.aria-label]="mobileOpen() ? 'Close navigation' : 'Open navigation'" [attr.aria-expanded]="mobileOpen()" aria-controls="mobile-nav" (click)="mobileOpen.set(!mobileOpen()); menu.set(null)" [class]="'grid size-11 place-items-center rounded-full border border-white bg-white/45 text-purple-strong xl:hidden ' + press">
        <svg appIcon="menu" [class]="'col-start-1 row-start-1 size-5 transition-[opacity,rotate] duration-[340ms] ease-glide ' + (mobileOpen() ? 'opacity-0 motion-safe:rotate-45' : 'opacity-100')"></svg>
        <svg appIcon="close" [class]="'col-start-1 row-start-1 size-5 transition-[opacity,rotate] duration-[340ms] ease-glide ' + (mobileOpen() ? 'opacity-100' : 'opacity-0 motion-safe:-rotate-45')"></svg>
      </button>
      <nav aria-label="Mobile navigation" id="mobile-nav" [attr.inert]="mobileOpen() ? null : ''" [class]="'absolute top-full right-0 left-0 mt-3 max-h-[70svh] overflow-y-auto overscroll-contain rounded-[28px] p-3 xl:hidden ' + frostedMenu + ' ' + menuGlide + ' ' + menuPose(mobileOpen())">
        @for (group of navigation; track group.label) {
          <ng-container *ngTemplateOutlet="dropdown; context: { $implicit: group, mobile: true }" />
        }
        <button type="button" (click)="emit({ kind: 'detail', item: news }, $event)" class="min-h-11 w-full rounded-full px-4 text-left font-medium hover:bg-white">{{ news.title }}</button>
        <div class="mt-2 flex flex-wrap gap-2 border-t border-[#e9deff] p-2">
          <button type="button" (click)="emit({ kind: 'login' }, $event)" class="min-h-11 rounded-full border border-[#7c3aed]/25 bg-white px-6 font-medium shadow-[inset_0_1px_0_#fff,0_6px_18px_-10px_#5e35b466]">Login</button>
          </div>
      </nav>
    </header>
  `,
})
export class SiteHeaderComponent {
  readonly open = output<OpenRequest>();

  protected readonly navigation = navigation;
  protected readonly news = news;
  protected readonly glass = glass;
  protected readonly press = press;
  protected readonly frostedMenu = frostedMenu;
  protected readonly menuGlide = menuGlide;
  protected readonly menuPose = menuPose;

  protected readonly menu = signal<string | null>(null);
  protected readonly mobileOpen = signal(false);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly mobileTrigger = viewChild.required<ElementRef<HTMLButtonElement>>('mobileTrigger');
  private menuTrigger: HTMLButtonElement | null = null;

  private key(group: NavGroup, mobile: boolean) { return `${mobile ? 'mobile' : 'desktop'}-${group.label}`; }
  protected isOpen(group: NavGroup, mobile: boolean) { return this.menu() === this.key(group, mobile); }
  protected menuId(group: NavGroup, mobile: boolean) { return `${mobile ? 'mobile' : 'desktop'}-${group.label.toLowerCase()}`; }

  protected toggle(group: NavGroup, mobile: boolean, event: Event) {
    this.menuTrigger = event.currentTarget as HTMLButtonElement;
    this.menu.set(this.isOpen(group, mobile) ? null : this.key(group, mobile));
  }

  protected triggerClass(group: NavGroup, mobile: boolean) {
    return `flex min-h-11 items-center gap-1 rounded-full font-medium text-ink/80 hover:text-purple-strong ${press} ${mobile ? 'w-full justify-between px-4 text-left' : 'px-2 text-[15px]'} ${this.isOpen(group, mobile) ? 'text-purple-strong' : ''}`;
  }

  protected panelClass(group: NavGroup, mobile: boolean) {
    const open = this.isOpen(group, mobile);
    return mobile
      ? `grid transition-[grid-template-rows,opacity] duration-[340ms] ease-glide ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`
      : `absolute top-full left-1/2 mt-3 w-60 -translate-x-1/2 rounded-3xl ${frostedMenu} ${menuGlide} ${menuPose(open)}`;
  }

  /** Focus returns to whatever opened the dialog: the open menu's trigger if a menu was open. */
  protected emit(state: DialogState, event: Event) {
    const trigger = this.mobileOpen() ? this.mobileTrigger().nativeElement : this.menu() && this.menuTrigger ? this.menuTrigger : (event.currentTarget as HTMLElement);
    this.closeAll();
    this.open.emit({ state, trigger });
  }

  protected closeAll() {
    this.menu.set(null);
    this.mobileOpen.set(false);
  }

  protected outside(event: PointerEvent) {
    if (event.target instanceof Node && !this.host.contains(event.target)) this.closeAll();
  }

  protected escape() {
    if (document.querySelector('dialog[open]')) return;
    if (this.menu()) { this.menu.set(null); this.menuTrigger?.focus(); }
    else if (this.mobileOpen()) { this.mobileOpen.set(false); this.mobileTrigger().nativeElement.focus(); }
  }
}
