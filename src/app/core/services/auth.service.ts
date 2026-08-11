import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of, throwError } from "rxjs";
import { delay, map } from "rxjs/operators";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../../environments/environment";
export interface CaptchaResponse {
  captchaImage: string;
  captchaToken: string;
  status: number;
}
const baseUrl = environment.apiBaseUrl;
const DEMO_LOGIN_ID = "admin";
const DEMO_PASSWORD = "Admin@123";

@Injectable({ providedIn: "root" })
export class AuthService {
  constructor(private http: HttpClient) {}

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  getToken(): string | null {
    return localStorage.getItem("token");
  }

  // login(request: LoginRequest): Observable<AuthenticatedUser> {
  //   return this.attemptLogin(request).pipe(
  //     map((response) => {
  //       this.persistSession(response);
  //       this.currentUser$.next(response.user);
  //       return response.user;
  //     })
  //   );
  // }

  logout(): void {
    localStorage.removeItem("token");
    // this.currentUser$.next(null);
  }
  getCaptcha(): Observable<CaptchaResponse> {
    return this.http.get<CaptchaResponse>(`${baseUrl}/get-captcha`);
  }
  authenticate(payload: any): Observable<any> {
    return this.http.post<any>(`${baseUrl}/authenticate`, payload);
  }
  verifyOtp(payload: any): Observable<any> {
    return this.http.post<any>(`${baseUrl}/verify-otp`, payload);
  }
  saveToken(token: string): void {
    localStorage.setItem("token", token);
  }
  saveRefreshToken(token: string): void {
    localStorage.setItem("saveRefreshToken", token);
  }
  generateOtp(payload: any) {
    return this.http.post<any>(`${baseUrl}/forgot-password`, payload);
  }
  resetPassword(payload: any) {
    return this.http.post<any>(`${baseUrl}/verify-forgot-password-otp`, payload);
  }
}
