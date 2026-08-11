import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LandHoldingsStatusComponent } from './land-holdings-status.component';

describe('LandHoldingsStatusComponent', () => {
  let component: LandHoldingsStatusComponent;
  let fixture: ComponentFixture<LandHoldingsStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandHoldingsStatusComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LandHoldingsStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
