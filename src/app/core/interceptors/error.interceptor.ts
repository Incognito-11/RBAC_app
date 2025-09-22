import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../auth/auth.service';
import { Router } from '@angular/router';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(private router: Router, private authService: AuthService) {}

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An unknown error occurred!';

        if (error.error instanceof ErrorEvent) {
          // Client-side error
          errorMessage = `Error: ${error.error.message}`;
        } else {
          // Server-side error
          switch (error.status) {
            case 0:
              errorMessage = 'Network error: Unable to connect to the server.';
              break;
            case 400:
              errorMessage = `Bad Request: ${
                error.error?.message || error.statusText
              }`;
              break;
            case 401:
              errorMessage =
                'Unauthorized: Session expired or invalid credentials. Please log in again.';
              setTimeout(() => this.authService.logout(), 0);
              break;
            case 403:
              errorMessage =
                'Forbidden: You do not have permission to access this resource.';
              break;
            case 404:
              errorMessage = 'Not Found: The requested resource was not found.';
              break;
            case 500:
              errorMessage =
                'Server Error: Something went wrong on the server.';
              break;
            default:
              errorMessage = `Error Code: ${error.status}\nMessage: ${
                error.error?.message || error.statusText
              }`;
              break;
          }
        }

        console.error('HTTP Error caught by interceptor:', errorMessage, error);
        return throwError(() => new Error(errorMessage));
      })
    );
  }
}
