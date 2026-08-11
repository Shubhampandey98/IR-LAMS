import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LandHoldingDetailsComponent } from './land-holding-details.component';

describe('LandHoldingDetailsComponent', () => {
  let component: LandHoldingDetailsComponent;
  let fixture: ComponentFixture<LandHoldingDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandHoldingDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LandHoldingDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
