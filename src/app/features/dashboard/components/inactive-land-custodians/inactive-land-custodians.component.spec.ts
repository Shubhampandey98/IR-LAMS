import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InactiveLandCustodiansComponent } from './inactive-land-custodians.component';

describe('InactiveLandCustodiansComponent', () => {
  let component: InactiveLandCustodiansComponent;
  let fixture: ComponentFixture<InactiveLandCustodiansComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InactiveLandCustodiansComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(InactiveLandCustodiansComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
