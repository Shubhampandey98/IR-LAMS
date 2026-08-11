import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MessageCenterInboxComponent } from './message-center-inbox.component';

describe('MessageCenterInboxComponent', () => {
  let component: MessageCenterInboxComponent;
  let fixture: ComponentFixture<MessageCenterInboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MessageCenterInboxComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MessageCenterInboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
