import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

const CHARSET = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
const LENGTH = 6;

@Injectable({ providedIn: 'root' })
export class CaptchaService {
  private readonly code$ = new BehaviorSubject<string>(this.generate());

  readonly current$ = this.code$.asObservable();

  get value(): string {
    return this.code$.value;
  }

  refresh(): string {
    const next = this.generate();
    this.code$.next(next);
    return next;
  }

  /** Case-sensitive check against the currently displayed captcha. */
  verify(input: string): boolean {
    return input === this.code$.value;
  }

  private generate(): string {
    let result = '';
    for (let i = 0; i < LENGTH; i++) {
      result += CHARSET.charAt(Math.floor(Math.random() * CHARSET.length));
    }
    return result;
  }
}
