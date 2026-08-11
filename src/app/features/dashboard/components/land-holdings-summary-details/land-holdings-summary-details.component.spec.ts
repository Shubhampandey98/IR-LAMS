import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LandHoldingsSummaryDetailsComponent } from './land-holdings-summary-details.component';

describe('LandHoldingsSummaryDetailsComponent', () => {
  let component: LandHoldingsSummaryDetailsComponent;
  let fixture: ComponentFixture<LandHoldingsSummaryDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandHoldingsSummaryDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LandHoldingsSummaryDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
