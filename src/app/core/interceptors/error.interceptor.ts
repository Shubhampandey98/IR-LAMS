import { Injectable } from '@angular/core';
import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';

/**
 * Watches every response for a 401/403 from the API and, when one
 * arrives, clears the local session and sends the user back to the
 * login screen instead of leaving them stuck on a broken page.
 */
@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(private readonly auth: AuthService, private readonly router: Router) {}

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401 || error.status === 403) {
          this.auth.logout();
          this.router.navigate(['/login'], {
            queryParams: { returnUrl: this.router.url, sessionExpired: true }
          });
        }
        return throwError(() => error);
      })
    );
  }
}
