import { Component, Inject } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AuthService } from '../../../../core/services/auth.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
export interface OtpAuthDialogData {
  maskedMobile: string;  // e.g. 'XXXXXX0473'
  maskedEmail: string;   // e.g. 'sanXXXXXXXXX@gmail.com'
  userName:string;
  password:string;
}
@Component({
  selector: 'app-otp-authentication-dialog',
  templateUrl: './otp-authentication-dialog.component.html',
  styleUrl: './otp-authentication-dialog.component.scss',
  standalone:false
})
export class OtpAuthenticationDialogComponent {
otpControl = new FormControl('', [Validators.required,]);
 
  verifying      = false;
  resending      = false;
  resendCooldown = 0;
  private cooldownTimer: ReturnType<typeof setInterval> | null = null;
 
  constructor(
    public dialogRef: MatDialogRef<OtpAuthenticationDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: OtpAuthDialogData, private readonly auth: AuthService,private toastr: ToastrService,private router: Router,
  ) {}
 
  ngOnInit(): void {
    // disable default close on backdrop click — user must use Log Off or Verify
    this.dialogRef.disableClose = true;
    this.startCooldown(30);
  }
 
  ngOnDestroy(): void {
    this.clearCooldown();
  }
 
 onVerify(): void {

  if (this.otpControl.invalid) {
    this.otpControl.markAsTouched();
    return;
  }

  this.verifying = true;

  const payload = {
    username: this.data.userName,
    otp: this.otpControl.value
  };

  this.auth.verifyOtp(payload).subscribe({

    next: (res) => {

      this.verifying = false;

      if (res?.status === 200 && res?.jsonData.token) {

        // Save Tokens
        this.auth.saveToken(res.jsonData.token);

        if (res.refreshToken) {
          this.auth.saveRefreshToken(res.jsonData.refreshToken);
        }

        this.toastr.success(res.message || 'Login Successful', 'Success');

        // Close Dialog
        this.dialogRef.close(true);

        // Navigate

      } else {

        this.toastr.error(
          res?.message || 'OTP verification failed.',
          'Verification Failed'
        );

        this.otpControl.setErrors({ invalid: true });
      }

    },

    error: (err) => {

      this.verifying = false;

      this.toastr.error(
        err?.error?.message || 'Unable to verify OTP.',
        'Error'
      );

      this.otpControl.setErrors({ invalid: true });

    }

  });

}
 
  onResend(): void {
    if (this.resendCooldown > 0 || this.resending) return;
    this.resending = true;
    // Replace with your actual service call:
    // this.authService.resendOtp().subscribe({
    //   next: () => { this.resending = false; this.otpControl.reset(); this.startCooldown(30); },
    //   error: () => this.resending = false,
    // });
    setTimeout(() => {
      this.resending = false;
      this.otpControl.reset();
      this.startCooldown(30);
    }, 800);
  }
 
  onLogOff(): void {
    this.dialogRef.close({ verified: false, loggedOff: true });
  }
 
  private startCooldown(seconds: number): void {
    this.clearCooldown();
    this.resendCooldown = seconds;
    this.cooldownTimer = setInterval(() => {
      this.resendCooldown--;
      if (this.resendCooldown <= 0) this.clearCooldown();
    }, 1000);
  }
 
  private clearCooldown(): void {
    if (this.cooldownTimer) { clearInterval(this.cooldownTimer); this.cooldownTimer = null; }
    this.resendCooldown = 0;
  }
}
