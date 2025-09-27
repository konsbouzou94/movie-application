import { HttpErrorResponse, HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ErrorDialogService } from '../services/error-dialog.service';
import { TranslateModule } from '@ngx-translate/core';

export const errorHandlingInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> => {
  const errorDialogService = inject(ErrorDialogService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'error.unknown';
      let errorTitle = 'error.requestFailed';

      if (error.error instanceof ErrorEvent) {
        // A client-side or network error occurred.
        errorTitle = 'error.networkError';
        errorMessage = 'error.clientSide';
      } else {
        // The backend returned an unsuccessful response code.
        errorTitle = 'errorTitleKey';
        errorMessage = 'errorMessageKey';
      }

      errorDialogService.show({
        title: errorTitle,
        message: errorMessage,
        closeText: 'ok'
      });

      return throwError(() => new Error(error.error?.message || error.message || 'Unknown error'));
    })
  );
};
