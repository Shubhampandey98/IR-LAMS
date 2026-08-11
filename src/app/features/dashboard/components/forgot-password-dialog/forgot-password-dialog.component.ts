import { Component, Inject } from "@angular/core";
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  Validators,
} from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { AuthService } from "../../../../core/services/auth.service";
import { ToastrService } from "ngx-toastr";
/** Validator: newPassword and confirmPassword must match */
export interface ForgotPasswordDialogData {
  // optional — nothing required to open this dialog
}
function passwordMatchValidator(
  group: AbstractControl,
): ValidationErrors | null {
  const newPwd = group.get("newPassword")?.value;
  const confirmPwd = group.get("confirmPassword")?.value;
  if (!newPwd || !confirmPwd) return null;
  return newPwd === confirmPwd ? null : { passwordMismatch: true };
}

@Component({
  selector: "app-forgot-password-dialog",
  standalone: false,
  templateUrl: "./forgot-password-dialog.component.html",
  styleUrl: "./forgot-password-dialog.component.scss",
})
export class ForgotPasswordDialogComponent {
  step1Form!: FormGroup;
  captchaImage = ""; // base64 or URL — set by loadCaptcha()
  captchaToken = "";
  captchaLoading = false;
  generatingOtp = false;

  // ---------- Step 2 ----------
  step2Form!: FormGroup;
  maskedMobile = ""; // set from Generate OTP response
  maskedEmail = "";
  resettingPassword = false;
  hideNewPassword = true;
  hideConfirmPassword = true;
  step: any;
  errorMessage: string = '';
  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ForgotPasswordDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ForgotPasswordDialogData,
    private readonly auth: AuthService,
    private toastr: ToastrService,
  ) {}

  ngOnInit(): void {
    this.step = "step1";
    this.dialogRef.disableClose = true;

    this.step1Form = this.fb.group({
      loginId: ["", [Validators.required]],
      captcha: ["", [Validators.required]],
    });

    this.step2Form = this.fb.group(
      {
        otp: ["", [Validators.required]],
        newPassword: ["", [Validators.required]],
        confirmPassword: ["", [Validators.required]],
      },
      { validators: passwordMatchValidator },
    );

    this.getCaptcha();
  }

  // ---------- Step 1 methods ----------
  getCaptcha(): void {
    this.captchaLoading = true;
    this.auth.getCaptcha().subscribe({
      next: (res: any) => {
        this.captchaImage = res.jsonData.captchaImage;
        this.captchaToken = res.jsonData.captchaToken;
        this.captchaLoading = false;
      },
      error: (err) => {},
    });
  }
  onGenerateOtp(): void {
    if (this.step1Form.invalid) {
      this.step1Form.markAllAsTouched();
      return;
    }
    this.generatingOtp = true;
    this.auth
      .generateOtp({
        username: this.step1Form.value.loginId,
        captchaAnswer: this.step1Form.value.captcha,
        captchaToken: this.captchaToken,
      })
      .subscribe({
        next: (res) => {
          if (res.status != 200) {
            this.generatingOtp = false;
            this.toastr.error(res.message);
            this.errorMessage = res.message;
            this.captchaToken = res.jsonData.captchaToken;
            this.captchaImage = res.jsonData.captchaImage;
            this.step1Form.get('captcha')?.setValue('');
            return;
          }
          this.generatingOtp = false;
          this.maskedMobile = res.jsonData.maskedPhone;
          this.maskedEmail = res.jsonData.maskedEmail;
          this.step = "step2";
          this.toastr.success(res.message);
        },
        error: (err) => {
          this.generatingOtp = false;
          if (err.status === 400)
            this.step1Form.get("captcha")?.setErrors({ invalid: true });
          this.getCaptcha();
          this.toastr.error(err.message);
        },
      });
  }

  // ---------- Step 2 methods ----------
  onResetPassword(): void {
    if (this.step2Form.invalid) {
      this.step2Form.markAllAsTouched();
      return;
    }
    this.resettingPassword = true;
    this.errorMessage = '';
    this.auth
      .resetPassword({
        username: this.step1Form.value.loginId,
        otp: this.step2Form.value.otp,
        newPassword: this.step2Form.value.newPassword,
      })
      .subscribe({
        next: (res) => {
          if (res.status != 200) {
            this.resettingPassword = false;
            this.toastr.error(res.message);
            this.errorMessage = res.message;
            return;
          }
          this.toastr.success(res.message);
          this.resettingPassword = false;
          this.dialogRef.close({ success: true });
        },
        error: (err) => {
          this.resettingPassword = false;
          if (err.status === 400)
            this.step2Form.get("otp")?.setErrors({ invalid: true });
        },
      });
    // setTimeout(() => {
    //   this.resettingPassword = false;
    //   this.dialogRef.close({ success: true });
    // }, 800);
  }
  close(): void {
    this.dialogRef.close();
  }
}
