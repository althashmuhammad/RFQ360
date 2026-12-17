import { ChangeDetectionStrategy, Component, input } from '@angular/core';

// Used as <svg appIcon="arrow" class="size-5"></svg> so the paths are created in the SVG namespace.
@Component({
  selector: 'svg[appIcon]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '1.85',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
  },
  template: `
    @switch (appIcon()) {
      @case ('arrow') { <svg:path d="M3 12h17m-7-7 7 7-7 7" /> }
      @case ('chevron') { <svg:path d="m6 9 6 6 6-6" /> }
      @case ('menu') { <svg:path d="M4 7h16M4 12h16M4 17h16" /> }
      @case ('close') { <svg:path d="m6 6 12 12M18 6 6 18" /> }
      @case ('calendar') {
        <svg:rect x="2.5" y="5" width="19" height="17" rx="2.3" />
        <svg:path d="M7 2.5v5m10-5v5M3 10h18" />
        <svg:path d="M7 14h.1m4.9 0h.1m4.9 0h.1M7 18h.1m4.9 0h.1m4.9 0h.1" stroke-width="2.8" />
      }
      @case ('bolt') { <svg:path d="M14.8 2.5 5 13.6h6.4l-2.1 8L19 10.4h-6.2l2-7.9Z" /> }
      @case ('layers') { <svg:path d="m2 8 10-5.5L22 8l-10 5.5L2 8Zm0 5 10 5.5L22 13M2 17.5 12 23l10-5.5" /> }
      @case ('play') {
        <svg:path d="M5 4.5c0-.8.8-1.2 1.5-.8l13 7.5a.9.9 0 0 1 0 1.6l-13 7.5c-.7.4-1.5 0-1.5-.8v-15Z" />
        <svg:path d="m10 9.5 4 2.5-4 2.5z" />
      }
      @case ('headset') {
        <svg:path d="M3.5 12v-1a8.5 8.5 0 0 1 17 0v1m0 5c0 2-1.8 4-5.5 4h-1.5" />
        <svg:rect x="1.5" y="11.5" width="4.5" height="6.5" rx="2" />
        <svg:rect x="18" y="11.5" width="4.5" height="6.5" rx="2" />
        <svg:rect x="10" y="19.5" width="4.5" height="3" rx="1.5" />
      }
      @case ('document') { <svg:path d="M6 3h9l4 4v14H6z" /><svg:path d="M15 3v4h4M9 12h7M9 16h5" /> }
      @case ('bars') { <svg:path d="M5 20v-8M12 20V4M19 20v-12M3 20h18" /> }
      @case ('shield') { <svg:path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><svg:path d="M8.5 12l2.5 2.5 4.5-5" /> }
      @case ('receipt') { <svg:path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z" /><svg:path d="M9 8h6M9 12h6" /> }
      @case ('truck') { <svg:path d="M3 6h11v11H3zM14 10h4l3 3v4h-7" /><svg:circle cx="7" cy="18" r="2" /><svg:circle cx="17" cy="18" r="2" /> }
      @case ('check') { <svg:path d="m5 12.5 4.5 4.5L19 7.5" /> }
      @case ('chat') { <svg:path d="M4 5h16v11H9l-5 4z" /><svg:path d="M8.5 10h.1m3.4 0h.1m3.4 0h.1" stroke-width="2.6" /> }
      @case ('trend') { <svg:path d="M3 17l6-6 4 4 8-9" /><svg:path d="M15 6h6v6" /> }
    }
  `,
})
export class IconComponent {
  readonly appIcon = input.required<string>();
}
