import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserFeedbackReportComponent } from './user-feedback-report.component';

describe('UserFeedbackReportComponent', () => {
  let component: UserFeedbackReportComponent;
  let fixture: ComponentFixture<UserFeedbackReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserFeedbackReportComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UserFeedbackReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
