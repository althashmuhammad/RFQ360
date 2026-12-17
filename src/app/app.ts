import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { DialogState, OpenRequest } from './data';
import { FeatureCardsComponent } from './feature-cards.component';
import { HeroComponent } from './hero.component';
import { PanelDialogComponent } from './panel-dialog.component';
import { ParallaxDirective } from './parallax.directive';
import { SiteHeaderComponent } from './site-header.component';
import { PhasesSectionComponent } from './phases-section.component';
import { ProblemSectionComponent } from './problem-section.component';
import { SuiteSectionComponent } from './suite-section.component';
import { WorkflowSectionComponent } from './workflow-section.component';

@Component({
  selector: 'app-root',
  imports: [SiteHeaderComponent, HeroComponent, FeatureCardsComponent, PanelDialogComponent, ParallaxDirective, SuiteSectionComponent, ProblemSectionComponent, WorkflowSectionComponent, PhasesSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main appParallax id="top" class="relative isolate flex min-h-svh flex-col overflow-hidden rounded-b-[clamp(36px,5vw,80px)] border-b border-white bg-[#F8F5FF]">
      <div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-hidden">
        <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,#fdfbff_0%,transparent_58%),radial-gradient(ellipse_at_85%_0%,#d9d2fd_0%,transparent_50%),radial-gradient(ellipse_at_12%_4%,#ebe1fc_0%,transparent_52%),linear-gradient(170deg,#f5f0fd,#f3f1ff_50%,#e6defa_80%,#efeeff)]"></div>
        <div class="absolute inset-0 animate-[ambient_11s_ease-in-out_infinite_alternate] bg-[radial-gradient(ellipse_at_50%_88%,#d9c3fd88,transparent_55%),radial-gradient(ellipse_at_95%_60%,#d6cffc88,transparent_45%),radial-gradient(ellipse_at_6%_55%,#f1e6ff,transparent_35%)]"></div>
      </div>
      <app-site-header (open)="openPanel($event)" />
      <app-hero (open)="openPanel($event)" />
      <app-feature-cards (open)="openPanel($event)" />
      <app-panel-dialog [(panel)]="panel" [(focusArea)]="focusArea" [(preview)]="preview" [trigger]="trigger()" />
    </main>
    <app-suite-section />
    <app-problem-section />
    <app-workflow-section />
    <app-phases-section (open)="openPanel($event)" />
  `,
})
export class App {
  protected readonly panel = signal<DialogState | null>(null);
  protected readonly focusArea = signal('');
  protected readonly preview = signal(false);
  protected readonly trigger = signal<HTMLElement | null>(null);

  protected openPanel({ state, trigger }: OpenRequest) {
    this.trigger.set(trigger);
    this.preview.set(false);
    this.focusArea.set('');
    this.panel.set(state);
  }
}
