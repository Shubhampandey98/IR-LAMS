import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MsgcenterStaticsMessageComponent } from './msgcenter-statics-message.component';

describe('MsgcenterStaticsMessageComponent', () => {
  let component: MsgcenterStaticsMessageComponent;
  let fixture: ComponentFixture<MsgcenterStaticsMessageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MsgcenterStaticsMessageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MsgcenterStaticsMessageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
