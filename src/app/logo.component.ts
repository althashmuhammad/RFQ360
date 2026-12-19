import { ChangeDetectionStrategy, Component } from '@angular/core';

let seq = 0;

/** The RFQ360 PRO wordmark: orbit mark, name and PRO badge. Wrap it in a link where needed. */
@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex items-center gap-1.5' },
  template: `
    <svg viewBox="0 0 58 46" class="h-7 w-9" fill="none" aria-hidden="true">
      <defs><linearGradient [attr.id]="gradientId" x1="0" x2=".55" y1="0" y2="1"><stop stop-color="#bf63fa" /><stop offset="1" stop-color="#5421d9" /></linearGradient></defs>
      <circle cx="29" cy="23" r="18" [attr.stroke]="gradientUrl" stroke-width="3" />
      <path d="M47 15c6-.1 8.8 1.8 7.2 4.4-2.5 4.3-14.8 10.1-28.2 12.9C13 35.1 4 34.1 3 30.6c-.5-1.7 1.6-3.8 5.3-5.9" stroke="#f0e6ff" stroke-width="6" />
      <path d="M47 15c6-.1 8.8 1.8 7.2 4.4-2.5 4.3-14.8 10.1-28.2 12.9C13 35.1 4 34.1 3 30.6c-.5-1.7 1.6-3.8 5.3-5.9" [attr.stroke]="gradientUrl" stroke-width="2.8" stroke-linecap="round" />
    </svg>
    <span class="text-[19px] leading-none font-bold tracking-[-.04em]">RFQ360</span>
    <span class="self-start rounded-full bg-[linear-gradient(#8c46ea,#5814c5)] px-1.5 py-px text-[10px] leading-tight font-bold tracking-wide text-white shadow-[0_3px_8px_#7443d34d]">PRO</span>
  `,
})
export class LogoComponent {
  protected readonly gradientId = `logoPurple${++seq}`;
  protected readonly gradientUrl = `url(#${this.gradientId})`;
}
