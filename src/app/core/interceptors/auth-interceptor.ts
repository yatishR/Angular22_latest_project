
import {
  HttpInterceptorFn,
  HttpErrorResponse
} from '@angular/common/http';

import {
  inject,
  PLATFORM_ID
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

import {
  catchError,
  switchMap,
  throwError
} from 'rxjs';

import { AuthService } from '../services/auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(AuthService);
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  const isBrowser = isPlatformBrowser(platformId);

  const isAuthRequest =
    req.url.includes('/auth/login') ||
    req.url.includes('/auth/refresh') ||
    req.url.includes('/auth/logout');

  // Access localStorage only in the browser
  const token = isBrowser
    ? localStorage.getItem('authToken')
    : null;

  const authReq = !isAuthRequest && token
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      })
    : req;

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {

      if (error.status !== 401 || isAuthRequest || !token || !isBrowser) {
        return throwError(() => error);
      }

      console.log('ACCESS TOKEN EXPIRED. Calling refresh API...');

      return authService.refreshAccessToken().pipe(

        catchError(refreshError => {

          console.error('REFRESH FAILED:', refreshError.status);

          authService.clearSession();

          void router.navigateByUrl('/login', {
            replaceUrl: true
          });

          return throwError(() => refreshError);
        }),

        switchMap(newToken => {

          console.log('REFRESH SUCCESS. Retrying original API...');

          const retryRequest = req.clone({
            setHeaders: {
              Authorization: `Bearer ${newToken}`
            }
          });

          return next(retryRequest);
        })
      );
    })
  );
};
