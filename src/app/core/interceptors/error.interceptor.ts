import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ToastService } from '../services/toast.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toast = inject(ToastService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (!req.url.includes('/auth/login') && error.status >= 500) {
        void toast.error('Error del servidor. Intenta más tarde.');
      }
      return throwError(() => error);
    }),
  );
};
