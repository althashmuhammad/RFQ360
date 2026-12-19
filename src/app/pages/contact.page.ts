import { ChangeDetectionStrategy, Component, ElementRef, signal, viewChild } from '@angular/core';
import { contactChannels, contactHero } from '../content/contact';
import { IconComponent } from '../icon.component';
import { PageHeroComponent } from '../page-hero.component';
import { PageShellComponent } from '../page-shell.component';
import { RevealDirective } from '../reveal.directive';
import { field, glass, iconTile, liftCard, purpleButton } from '../ui';

@Component({
  selector: 'app-contact-page',
  imports: [PageShellComponent, PageHeroComponent, IconComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-shell [compact]="true">
      <app-page-hero [eyebrow]="hero.eyebrow" [title]="hero.title" [accent]="hero.accent" [lead]="hero.lead" />
    </app-page-shell>

    <section aria-label="Contact RFQ360 Pro" class="mx-auto grid w-full max-w-6xl items-start gap-8 px-6 pt-28 sm:px-8 lg:grid-cols-[1.5fr_1fr] xl:pt-36">
      <div [class]="'rounded-[32px] p-7 sm:p-10 ' + glass" appReveal>
        <h2 #heading tabindex="-1" class="text-[clamp(24px,2.4vw,30px)] font-bold tracking-[-.03em] outline-none">{{ sent() ? 'Thanks, ' + firstName() + '!' : 'Send Us a Message' }}</h2>
        <div aria-live="polite">
          @if (sent()) {
            <p class="mt-4 text-[16px] leading-relaxed text-ink-muted">This is a preview only, so <strong class="text-ink">no message was sent</strong>. Once the form is connected, our team will reply to your email about your RFQ process.</p>
            <button type="button" (click)="edit()" class="mt-6 min-h-11 rounded-full px-3 font-semibold text-purple-strong hover:bg-[#eee3ff]">Edit message</button>
          }
        </div>
        <form #form [hidden]="sent()" (submit)="submit($event)" class="mt-6 grid gap-5 sm:grid-cols-2">
          <label class="block text-sm font-semibold">Full Name <span aria-hidden="true" class="text-[#7c3aed]">*</span>
            <input name="name" type="text" autocomplete="name" required [class]="field" />
          </label>
          <label class="block text-sm font-semibold">Company Name
            <input name="company" type="text" autocomplete="organization" [class]="field" />
          </label>
          <label class="block text-sm font-semibold">Email Address <span aria-hidden="true" class="text-[#7c3aed]">*</span>
            <input name="email" type="email" autocomplete="email" required [class]="field" />
          </label>
          <label class="block text-sm font-semibold">Phone / WhatsApp
            <input name="phone" type="tel" autocomplete="tel" [class]="field" />
          </label>
          <label class="block text-sm font-semibold sm:col-span-2">Tell us about your RFQ process <span aria-hidden="true" class="text-[#7c3aed]">*</span>
            <textarea name="message" rows="5" required [class]="field + ' resize-y'"></textarea>
          </label>
          <div class="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button type="submit" [class]="purpleButton + ' h-12 px-7'">Book a Demo <svg appIcon="arrow" class="size-5"></svg></button>
            <p class="text-[13px] text-ink-muted"><span aria-hidden="true" class="text-[#7c3aed]">*</span> Required</p>
          </div>
        </form>
      </div>

      <ul class="grid gap-4">
        @for (channel of channels; track channel.label; let i = $index) {
          <li [appReveal]="i * 80">
            <div [class]="'group flex items-center gap-4 rounded-[24px] p-5 ' + liftCard + ' ' + glass">
              <span [class]="iconTile"><svg [appIcon]="channel.icon" class="size-6"></svg></span>
              <span>
                <span class="block text-[13px] font-semibold tracking-[.12em] text-ink-muted uppercase">{{ channel.label }}</span>
                @if (channel.href) {
                  <a [href]="channel.href" target="_blank" rel="noopener" class="mt-1 block text-[16px] font-semibold hover:text-purple-strong">{{ channel.value }}</a>
                } @else {
                  <span class="mt-1 block text-[16px] font-semibold">{{ channel.value }}</span>
                }
              </span>
            </div>
          </li>
        }
        <li [appReveal]="channels.length * 80">
          <div [class]="'rounded-[24px] p-6 ' + glass">
            <p class="text-[16px] font-semibold tracking-[-.015em]">What to expect</p>
            <p class="mt-2 text-[15px] leading-relaxed text-ink-muted">Bring one of your typical RFQs. We'll walk it through sourcing, costing, margin and quotation in RFQ360 Pro.</p>
          </div>
        </li>
      </ul>
    </section>
  `,
})
export class ContactPage {
  protected readonly hero = contactHero;
  protected readonly channels = contactChannels;
  protected readonly glass = glass;
  protected readonly field = field;
  protected readonly iconTile = iconTile;
  protected readonly liftCard = liftCard;
  protected readonly purpleButton = purpleButton;

  protected readonly sent = signal(false);
  protected readonly firstName = signal('');
  private readonly heading = viewChild.required<ElementRef<HTMLHeadingElement>>('heading');
  private readonly form = viewChild.required<ElementRef<HTMLFormElement>>('form');

  /** Preview only: the browser validates required fields; nothing leaves the page. */
  protected submit(event: Event) {
    event.preventDefault();
    const name = String(new FormData(this.form().nativeElement).get('name') ?? '').trim();
    this.firstName.set(name.split(/\s+/)[0] || 'there');
    this.sent.set(true);
    queueMicrotask(() => this.heading().nativeElement.focus());
  }

  protected edit() {
    this.sent.set(false);
    queueMicrotask(() => (this.form().nativeElement.elements.namedItem('name') as HTMLInputElement | null)?.focus());
  }
}
