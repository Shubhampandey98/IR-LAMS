import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MsgcenterComposeMessageComponent } from './msgcenter-compose-message.component';

describe('MsgcenterComposeMessageComponent', () => {
  let component: MsgcenterComposeMessageComponent;
  let fixture: ComponentFixture<MsgcenterComposeMessageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MsgcenterComposeMessageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MsgcenterComposeMessageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
