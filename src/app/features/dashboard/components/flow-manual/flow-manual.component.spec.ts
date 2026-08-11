import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlowManualComponent } from './flow-manual.component';

describe('FlowManualComponent', () => {
  let component: FlowManualComponent;
  let fixture: ComponentFixture<FlowManualComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlowManualComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FlowManualComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
