import { Component } from '@angular/core';
import { AboutMeComponent } from 'src/app/features/about-me/about-me.component';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.css'],
  imports: [AboutMeComponent],
})
export class PortfolioComponent {}
