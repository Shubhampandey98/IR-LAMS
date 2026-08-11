import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
} from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { Subject, takeUntil } from "rxjs";
import { AuthService } from "../../core/services/auth.service";
import { CaptchaService } from "../../core/services/captcha.service";
import { MatDialog } from "@angular/material/dialog";
import {
  OtpAuthDialogData,
  OtpAuthenticationDialogComponent,
} from "../dashboard/components/otp-authentication-dialog/otp-authentication-dialog.component";
import { ToastrService } from "ngx-toastr";
import { ForgotPasswordDialogComponent } from "../dashboard/components/forgot-password-dialog/forgot-password-dialog.component";

@Component({
  selector: "app-login",
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.scss"],
  standalone: false,
})
export class LoginComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild("captchaCanvas") captchaCanvas!: ElementRef<HTMLCanvasElement>;

  readonly form: FormGroup;

  showPassword = false;
  isSubmitting = false;
  errorMessage: string | null = null;
  sessionExpired = false;
  maskedEmail: string = "";
  maskedPhone: string = "";
  private returnUrl = "/dashboard";
  private readonly destroyed$ = new Subject<void>();

  constructor(
    private readonly fb: FormBuilder,
    private readonly auth: AuthService,
    private readonly captcha: CaptchaService,
    private readonly router: Router,
    private readonly route: ActivatedRoute,
    private dialog: MatDialog,
    private toastr: ToastrService,
  ) {
    this.form = this.fb.group({
      loginId: ["", [Validators.required]],
      password: ["", [Validators.required]],
      captchaInput: ["", [Validators.required]],
    });
  }
  captchaImage = "";
  captchaToken = "";
  ngOnInit(): void {
    this.returnUrl =
      this.route.snapshot.queryParamMap.get("returnUrl") ?? "/dashboard";
    this.sessionExpired =
      this.route.snapshot.queryParamMap.get("sessionExpired") === "true";

    // this.captcha.current$.pipe(takeUntil(this.destroyed$)).subscribe(() => {
    //   // Redraw whenever the canvas already exists (e.g. after a manual refresh).
    //   if (this.captchaCanvas) {
    //     this.drawCaptcha();
    //   }
    // });
    //  this.getCaptcha();
  }

  getCaptcha(): void {
    this.auth.getCaptcha().subscribe({
      next: (res: any) => {
        this.captchaImage = res.jsonData.captchaImage;
        this.captchaToken = res.jsonData.captchaToken;
      },
      error: (err) => {},
    });
  }
  ngAfterViewInit(): void {
    this.getCaptcha();
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  refreshCaptcha(): void {
    this.getCaptcha();
  }

  onSubmit(): void {
    this.errorMessage = null;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.isSubmitting = true;
    const { loginId, password, captchaInput } = this.form.value;
    const payload = {
      username: loginId,
      password: password,
      captchaToken: this.captchaToken,
      captchaAnswer: captchaInput,
    };

    this.auth.authenticate(payload).subscribe({
      next: (res) => {
        this.isSubmitting = false;

        if (res.status !== 200) {
          this.errorMessage = res.message;
          this.toastr.error(res.message);
          this.captchaToken = res.jsonData.captchaToken;
          this.captchaImage = res.jsonData.captchaImage;
          this.form.get('captchaInput')?.setValue('');
          return;
        }
        this.maskedPhone = res.maskedPhone;
        this.maskedEmail = res.maskedEmail;
        this.toastr.success(res.message);
        this.openOtpDialog();
      },
      error: (err) => {
        this.isSubmitting = false;

        this.errorMessage =
          err?.error?.message || "Unable to sign in. Please try again.";

        this.refreshCaptcha();
      },
    });
  }
  openOtpDialog(): void {
    const { loginId, password, captchaInput } = this.form.value;
    const dialogRef = this.dialog.open(OtpAuthenticationDialogComponent, {
      width: "480px",
      maxWidth: "95vw",
      panelClass: "otp-dialog-panel",
      autoFocus: true,
      disableClose: true, // also set inside component via dialogRef.disableClose
      data: <OtpAuthDialogData>{
        maskedMobile: this.maskedPhone,
        maskedEmail: this.maskedEmail,
        userName: loginId,
        password: password,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      this.router.navigate(["/"]);
      // if (result === 'true') {
      //   // OTP verified — proceed with login/navigation
      //   console.log('Verified, token:', result.token);
      //   this.router.navigateByUrl(this.returnUrl);
      // } else if (result?.loggedOff) {
      //   // User clicked Log Off — redirect to login page
      //   this.router.navigate(['/login']);
      // }
    });
  }

  loginWithSso(): void {
    // Placeholder for IR-SSO redirect integration.
    window.alert("IR-SSO login is not configured in this demo build.");
  }
  openForgotPassword(): void {
    const dialogRef = this.dialog.open(ForgotPasswordDialogComponent, {
      width: "560px",
      maxWidth: "95vw",
      panelClass: "fpd-dialog-panel",
      autoFocus: false,
      disableClose: true,
      data: {},
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result?.success) {
        this.getCaptcha();
        // Password reset successful — show success message / redirect to login
      }
    });
  }
}
