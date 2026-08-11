import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LandHoldingsSummaryComponent } from './land-holdings-summary.component';

describe('LandHoldingsSummaryComponent', () => {
  let component: LandHoldingsSummaryComponent;
  let fixture: ComponentFixture<LandHoldingsSummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandHoldingsSummaryComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LandHoldingsSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
