import { Injectable, inject } from '@angular/core';
import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest
} from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { environment } from '../../../environments/environment';
import { AuthService } from '../services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {

    const token = this.authService.getToken();

    const isApiRequest = req.url.startsWith(environment.apiBaseUrl);

    const isLoginRequest =
      req.url.includes('/authenticate') ||   req.url.includes('/get-captcha') ||  req.url.includes('/forgot-password') ||  req.url.includes('/verify-forgot-password-otp') ||
      req.url.includes('/verify-otp');

    let request = req;

    if (token && isApiRequest && !isLoginRequest) {

      request = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });

    }

    return next.handle(request).pipe(

      catchError((error: HttpErrorResponse) => {

        switch (error.status) {

          case 401:

            this.authService.logout();

            this.router.navigate(['/login']);

            break;

          case 403:

            console.error('Access Denied');

            break;

          case 500:

            console.error('Internal Server Error');

            break;
        }

        return throwError(() => error);

      })

    );

  }

}
