import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

/**
 * Auth interceptor — attaches Bearer token from localStorage to every outbound request.
 * Strips credentials on cross-origin requests to prevent token leakage.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('auth_token');

  // Only attach token to same-origin or trusted API requests
  const isApiRequest = req.url.startsWith('/api') || req.url.includes('localhost:3000');

  let secureReq = req;
  if (token && isApiRequest) {
    secureReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
        'X-Requested-With': 'XMLHttpRequest', // CSRF mitigation
      },
      withCredentials: true
    });
  }

  return next(secureReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        // Token expired — clear and redirect to login
        localStorage.removeItem('auth_token');
        console.warn('[AuthInterceptor] 401 Unauthorized — token cleared.');
      }
      if (error.status === 403) {
        console.warn('[AuthInterceptor] 403 Forbidden — insufficient permissions.');
      }
      return throwError(() => error);
    })
  );
};
