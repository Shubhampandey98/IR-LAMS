import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MessageBodyDialogComponent } from './message-body-dialog.component';

describe('MessageBodyDialogComponent', () => {
  let component: MessageBodyDialogComponent;
  let fixture: ComponentFixture<MessageBodyDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MessageBodyDialogComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MessageBodyDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
