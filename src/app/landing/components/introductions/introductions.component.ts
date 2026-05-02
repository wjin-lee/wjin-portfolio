import { Component } from '@angular/core';
import { GradientBlockHighlightComponent } from '@landing/components/gradient-block-highlight/gradient-block-highlight.component';

@Component({
  selector: 'app-introductions',
  standalone: true,
  imports: [GradientBlockHighlightComponent],
  templateUrl: './introductions.component.html',
  styleUrl: './introductions.component.css',
})
export class IntroductionsComponent {}
