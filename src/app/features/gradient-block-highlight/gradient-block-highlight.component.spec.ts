import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GradientBlockHighlightComponent } from './gradient-block-highlight.component';

describe('GradientBlockHighlightComponent', () => {
  let component: GradientBlockHighlightComponent;
  let fixture: ComponentFixture<GradientBlockHighlightComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GradientBlockHighlightComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GradientBlockHighlightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
