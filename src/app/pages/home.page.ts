import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FeatureCardsComponent } from '../feature-cards.component';
import { GccSectionComponent } from '../gcc-section.component';
import { HeroComponent } from '../hero.component';
import { PageShellComponent } from '../page-shell.component';
import { PhasesSectionComponent } from '../phases-section.component';
import { ProblemSectionComponent } from '../problem-section.component';
import { SuiteSectionComponent } from '../suite-section.component';
import { WhySectionComponent } from '../why-section.component';
import { WorkflowSectionComponent } from '../workflow-section.component';

@Component({
  selector: 'app-home-page',
  imports: [PageShellComponent, HeroComponent, FeatureCardsComponent, SuiteSectionComponent, ProblemSectionComponent, WorkflowSectionComponent, PhasesSectionComponent, WhySectionComponent, GccSectionComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-shell>
      <app-hero />
      <app-feature-cards />
    </app-page-shell>
    <app-suite-section />
    <app-problem-section />
    <app-workflow-section />
    <app-phases-section />
    <app-why-section />
    <app-gcc-section />
  `,
})
export class HomePage {}
