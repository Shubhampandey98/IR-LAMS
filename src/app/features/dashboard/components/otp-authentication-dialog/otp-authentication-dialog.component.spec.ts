import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OtpAuthenticationDialogComponent } from './otp-authentication-dialog.component';

describe('OtpAuthenticationDialogComponent', () => {
  let component: OtpAuthenticationDialogComponent;
  let fixture: ComponentFixture<OtpAuthenticationDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OtpAuthenticationDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OtpAuthenticationDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
