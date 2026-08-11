import { Component, Inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
export interface UpdatePasswordData {
  loginId: string;
}
 
/** Confirms that `newPassword` and `confirmPassword` controls match. */
function passwordsMatchValidator(group: AbstractControl): ValidationErrors | null {
  const newPassword = group.get('newPassword');
  const confirmPassword = group.get('confirmPassword');

  if (!newPassword?.value || !confirmPassword?.value) {
    return null;
  }

  if (newPassword.value !== confirmPassword.value) {
    confirmPassword.setErrors({
      ...confirmPassword.errors,
      passwordMismatch: true
    });
  } else if (confirmPassword.hasError('passwordMismatch')) {
    const errors = { ...confirmPassword.errors };
    delete errors['passwordMismatch'];
    confirmPassword.setErrors(Object.keys(errors).length ? errors : null);
  }

  return null;
}
@Component({
  selector: 'app-update-password-dialog',
  standalone: false,
  templateUrl: './update-password-dialog.component.html',
  styleUrl: './update-password-dialog.component.scss'
})
export class UpdatePasswordDialogComponent {
 passwordForm!: FormGroup;
  saving = false;
 
  hideCurrentPassword = true;
  hideNewPassword = true;
  hideConfirmPassword = true;
 
  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<UpdatePasswordDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: UpdatePasswordData
  ) {}
 
  ngOnInit(): void {
    this.passwordForm = this.fb.group(
      {
        currentPassword: ['', [Validators.required]],
        newPassword: ['', [Validators.required, Validators.minLength(8)]],
        confirmPassword: ['', [Validators.required]],
      },
      { validators: passwordsMatchValidator }
    );
  }
 
  get loginId(): string {
    return this.data?.loginId ?? '';
  }
 
  /** Rough 0–4 strength score used to drive the meter's width + label. */
  get passwordStrength(): number {
    const value: string = this.passwordForm?.get('newPassword')?.value ?? '';
    if (!value) return 0;
    let score = 0;
    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;
    return score; // 0–4
  }
 
  get passwordStrengthLabel(): string {
    return ['Too short', 'Weak', 'Fair', 'Good', 'Strong'][this.passwordStrength];
  }
 
  onUpdate(): void {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }
    this.saving = true;
    // Replace with your actual service call.
    // this.accountService.updatePassword(this.passwordForm.value).subscribe({
    //   next: () => { this.saving = false; this.dialogRef.close(true); },
    //   error: () => this.saving = false,
    // });
    setTimeout(() => {
      this.saving = false;
      this.dialogRef.close(true); // demo placeholder
    }, 800);
  }
 
  close(): void {
    this.dialogRef.close();
  }
}
