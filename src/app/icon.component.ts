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
      @case ('users') { <svg:circle cx="9" cy="8" r="3.5" /><svg:path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .6 3.2 2.3 3.5 5.2" /> }
      @case ('factory') { <svg:path d="M3 21V10l6 4V10l6 4V4h5v17z" /><svg:path d="M7 17h2m4 0h2" /> }
      @case ('send') { <svg:path d="M21 3 10 14M21 3l-7 18-4-7-7-4z" /> }
      @case ('inbox') { <svg:path d="M3 13h5l1.5 3h5L16 13h5" /><svg:path d="M5.5 5h13L21 13v6H3v-6z" /> }
      @case ('coins') { <svg:ellipse cx="9" cy="7" rx="6" ry="3" /><svg:path d="M3 7v5c0 1.7 2.7 3 6 3s6-1.3 6-3V7" /><svg:path d="M9 15v2c0 1.7 2.7 3 6 3s6-1.3 6-3v-5c0-1.6-2.4-2.9-5.5-3" /> }
      @case ('percent') { <svg:path d="M19 5 5 19" /><svg:circle cx="7" cy="7" r="2.5" /><svg:circle cx="17" cy="17" r="2.5" /> }
      @case ('scale') { <svg:path d="M12 3v18M7 21h10M4 7h16M6 7l-3 7a3.5 3.5 0 0 0 6 0zM18 7l-3 7a3.5 3.5 0 0 0 6 0z" /> }
      @case ('tag') { <svg:path d="M3 12V3h9l9 9-9 9z" /><svg:circle cx="7.5" cy="7.5" r="1.5" /> }
      @case ('palette') { <svg:path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 1.5-2.2-.6-1.3.3-2.8 1.8-2.8H18a3 3 0 0 0 3-3c0-5.5-4-10-9-10Z" /><svg:circle cx="7.5" cy="11" r="1" /><svg:circle cx="10.5" cy="7" r="1" /><svg:circle cx="15.5" cy="8" r="1" /> }
      @case ('history') { <svg:path d="M3.5 12a8.5 8.5 0 1 0 2.4-5.9L3 9M3 4v5h5" /><svg:path d="M12 8v4.5l3 2" /> }
      @case ('dashboard') { <svg:rect x="3" y="3" width="7.5" height="9" rx="1.8" /><svg:rect x="13.5" y="3" width="7.5" height="5" rx="1.8" /><svg:rect x="13.5" y="11" width="7.5" height="10" rx="1.8" /><svg:rect x="3" y="15" width="7.5" height="6" rx="1.8" /> }
      @case ('task') { <svg:rect x="4" y="3" width="16" height="18" rx="2.5" /><svg:path d="m8 9 1.5 1.5L12 8M8 15l1.5 1.5L12 14M14.5 9.5H17M14.5 15.5H17" /> }
      @case ('lock') { <svg:rect x="4" y="10.5" width="16" height="10.5" rx="2.5" /><svg:path d="M8 10.5V7a4 4 0 0 1 8 0v3.5M12 14.5v3" /> }
      @case ('book') { <svg:path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5zM4 19.5A1.5 1.5 0 0 0 5.5 21H20" /><svg:path d="M8.5 7.5h7" /> }
      @case ('database') { <svg:ellipse cx="12" cy="5.5" rx="8" ry="3" /><svg:path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /> }
      @case ('globe') { <svg:circle cx="12" cy="12" r="9" /><svg:path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z" /> }
      @case ('sparkle') { <svg:path d="M12 3c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7ZM19 15.5c.3 1.9 1 2.6 2.5 2.9-1.5.3-2.2 1-2.5 2.9-.3-1.9-1-2.6-2.5-2.9 1.5-.3 2.2-1 2.5-2.9Z" /> }
      @case ('target') { <svg:circle cx="12" cy="12" r="9" /><svg:circle cx="12" cy="12" r="5" /><svg:circle cx="12" cy="12" r="1.2" /> }
      @case ('telescope') { <svg:path d="m3.5 12.5 13-6.5 2 4-13 6.5zM16.5 6l2.5-1.2 2 4-2.5 1.2M10 15l-3 6M12 14l3 7" /> }
      @case ('code') { <svg:path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" /> }
      @case ('building') { <svg:path d="M4 21V4.5L13 3v18M13 8l7 2v11M2 21h20" /><svg:path d="M7.5 8h2m-2 4h2m-2 4h2m7-2h.01M16.5 17h.01" /> }
      @case ('flame') { <svg:path d="M12 21c-4 0-7-2.6-7-6.5 0-3.4 2.4-5.6 3.8-8 .4 1.8 1.4 3 2.7 3.6C11.8 7 12.7 4.6 15 3c.3 3 4 5.6 4 11.5 0 3.9-3 6.5-7 6.5Z" /><svg:path d="M12 21c-1.7 0-3-1.2-3-3 0-1.7 1.6-2.7 3-4.5 1.4 1.8 3 2.8 3 4.5 0 1.8-1.3 3-3 3Z" /> }
      @case ('wrench') { <svg:path d="M14.5 3.5a5 5 0 0 0-5.3 6.6L3.5 15.8a2.1 2.1 0 0 0 3 3l5.7-5.7a5 5 0 0 0 6.6-5.3l-3 3-2.7-.6-.6-2.7z" /> }
      @case ('plug') { <svg:path d="M9 3v5m6-5v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4" /> }
      @case ('hardhat') { <svg:path d="M3 18h18M4 18v-3a8 8 0 0 1 16 0v3M10 7.5V5h4v2.5M9 8.5 10 13m5-4.5L14 13" /> }
      @case ('fan') { <svg:circle cx="12" cy="12" r="1.8" /><svg:path d="M12 10.2C11 6.5 12 3 15 3c2.5 0 2.5 4-3 7.2ZM13.8 12c3.7-1 7.2 0 7.2 3 0 2.5-4 2.5-7.2-3ZM12 13.8c1 3.7 0 7.2-3 7.2-2.5 0-2.5-4 3-7.2ZM10.2 12C6.5 13 3 12 3 9c0-2.5 4-2.5 7.2 3Z" /> }
      @case ('vest') { <svg:path d="M8 3 4.5 5v16H11v-6.5L8 3ZM16 3l3.5 2v16H13v-6.5L16 3ZM8 3c1 2.5 2.5 4 4 4s3-1.5 4-4" /><svg:path d="M4.5 12H11m2 0h6.5" /> }
      @case ('medical') { <svg:rect x="3" y="3" width="18" height="18" rx="4" /><svg:path d="M12 7.5v9M7.5 12h9" /> }
      @case ('cart') { <svg:path d="M2.5 3.5h3l2.2 11h11l2-8H6.5" /><svg:circle cx="9" cy="19" r="1.6" /><svg:circle cx="17" cy="19" r="1.6" /> }
      @case ('mail') { <svg:rect x="3" y="5" width="18" height="14" rx="2.5" /><svg:path d="m3.5 6.5 8.5 6.5 8.5-6.5" /> }
      @case ('phone') { <svg:path d="M5 3.5h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.6 6.6l1.4-2.3 4.5 1.8V19a2 2 0 0 1-2.2 2C10.3 20.4 3.6 13.7 3 6.2A2 2 0 0 1 5 3.5Z" /> }
      @case ('plus') { <svg:path d="M12 5v14M5 12h14" /> }
      @case ('server') { <svg:rect x="3" y="4" width="18" height="7" rx="2" /><svg:rect x="3" y="13" width="18" height="7" rx="2" /><svg:path d="M7 7.5h.1M7 16.5h.1" stroke-width="2.6" /> }
    }
  `,
})
export class IconComponent {
  readonly appIcon = input.required<string>();
}
