import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapHrmsIdComponent } from './map-hrms-id.component';

describe('MapHrmsIdComponent', () => {
  let component: MapHrmsIdComponent;
  let fixture: ComponentFixture<MapHrmsIdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapHrmsIdComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MapHrmsIdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
