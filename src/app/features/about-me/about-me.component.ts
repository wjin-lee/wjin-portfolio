import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GradientBlockHighlightComponent } from '../gradient-block-highlight/gradient-block-highlight.component';

@Component({
  selector: 'app-about-me',
  templateUrl: './about-me.component.html',
  styleUrls: ['./about-me.component.css'],
  imports: [GradientBlockHighlightComponent, RouterLink],
})
export class AboutMeComponent {}
