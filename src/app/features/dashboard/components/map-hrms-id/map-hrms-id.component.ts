import { Component, Inject } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
export interface MapHrmsIdDialogData {
  irLamsUserId: string;
}
@Component({
  selector: 'app-map-hrms-id',
  standalone: false,
  templateUrl: './map-hrms-id.component.html',
  styleUrl: './map-hrms-id.component.scss'
})
export class MapHrmsIdComponent {
 form: FormGroup;
 
  hidePassword = true;
 
  // ---------- "Get HRMS OTP" flow state (when hasOtpToday = 'no') ----------
  requestingOtp = false;
  otpRequested = false; // once true, the OTP input field appears below the button
  otpResendCooldown = 0; // seconds remaining before "Resend OTP" is allowed
  private cooldownTimer: ReturnType<typeof setInterval> | null = null;
 
  authenticating = false;
 
  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<MapHrmsIdComponent>,
    @Inject(MAT_DIALOG_DATA) public data: MapHrmsIdDialogData
  ) {
    this.form = this.fb.group({
      hrmsId: [{ value: this.data?.irLamsUserId?.toLowerCase() ?? '', disabled: false }, [Validators.required]],
      hrmsPassword: ['', [Validators.required]],
      hasOtpToday: ['yes', [Validators.required]], // 'yes' | 'no'
      hrmsOtp: ['', [Validators.required]],
    });
 
    // Re-validate the OTP field's "required" state whenever the toggle
    // changes, and reset OTP-request state when switching to "no".
    this.form.get('hasOtpToday')?.valueChanges.subscribe((value: 'yes' | 'no') => {
      const otpControl = this.form.get('hrmsOtp');
      if (value === 'no') {
        this.otpRequested = false;
        this.clearCooldown();
        otpControl?.reset('');
        otpControl?.clearValidators(); // becomes required only after OTP is requested
      } else {
        otpControl?.setValidators([Validators.required]);
      }
      otpControl?.updateValueAndValidity();
    });
  }
 
  get isNoOtpToday(): boolean {
    return this.form.get('hasOtpToday')?.value === 'no';
  }
 
  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }
 
  /** Triggered by the "Get HRMS OTP" button when the user said they don't
   *  already have today's OTP. */
  onGetHrmsOtp(): void {
    if (this.form.get('hrmsId')?.invalid || this.form.get('hrmsPassword')?.invalid) {
      this.form.get('hrmsId')?.markAsTouched();
      this.form.get('hrmsPassword')?.markAsTouched();
      return;
    }
 
    this.requestingOtp = true;
    // Replace with your actual service call, e.g.:
    // this.hrmsService.requestOtp(this.form.get('hrmsId')?.value).subscribe({
    //   next: () => {
    //     this.requestingOtp = false;
    //     this.otpRequested = true;
    //     this.form.get('hrmsOtp')?.setValidators([Validators.required]);
    //     this.form.get('hrmsOtp')?.updateValueAndValidity();
    //     this.startCooldown(30);
    //   },
    //   error: () => this.requestingOtp = false,
    // });
 
    // Demo placeholder — remove once wired to a real API.
    setTimeout(() => {
      this.requestingOtp = false;
      this.otpRequested = true;
      this.form.get('hrmsOtp')?.setValidators([Validators.required]);
      this.form.get('hrmsOtp')?.updateValueAndValidity();
      this.startCooldown(30);
    }, 800);
  }
 
  private startCooldown(seconds: number): void {
    this.clearCooldown();
    this.otpResendCooldown = seconds;
    this.cooldownTimer = setInterval(() => {
      this.otpResendCooldown--;
      if (this.otpResendCooldown <= 0) {
        this.clearCooldown();
      }
    }, 1000);
  }
 
  private clearCooldown(): void {
    if (this.cooldownTimer) {
      clearInterval(this.cooldownTimer);
      this.cooldownTimer = null;
    }
    this.otpResendCooldown = 0;
  }
 
  onAuthenticateAndMap(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
 
    this.authenticating = true;
    // Replace with your actual service call, e.g.:
    // this.hrmsService.authenticateAndMap(this.form.getRawValue()).subscribe({
    //   next: (res) => { this.authenticating = false; this.dialogRef.close(res); },
    //   error: () => this.authenticating = false,
    // });
 
    // Demo placeholder — remove once wired to a real API.
    setTimeout(() => {
      this.authenticating = false;
      this.dialogRef.close(this.form.getRawValue());
    }, 800);
  }
 
  close(): void {
    this.clearCooldown();
    this.dialogRef.close();
  }
}
