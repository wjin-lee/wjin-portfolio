import { Component, input } from '@angular/core';

@Component({
  selector: 'app-gradient-block-highlight',
  imports: [],
  templateUrl: './gradient-block-highlight.component.html',
  styleUrl: './gradient-block-highlight.component.css',
})
export class GradientBlockHighlightComponent {
  text = input.required<string>();
}
