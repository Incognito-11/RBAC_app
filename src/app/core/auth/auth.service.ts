import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { User } from './user.model';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient, private router: Router) {
    const storedUser = localStorage.getItem('currentUser');
    this.currentUserSubject = new BehaviorSubject<User | null>(
      storedUser ? JSON.parse(storedUser) : null
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  register(user: Omit<User, 'id' | 'token'>): Observable<User> {
    const newUser: User = {
      ...user,
      id: Math.floor(Math.random() * 1000) + 100, // Use backend-generated IDs in real apps
      role: user.role || 'User',
      token: `fake-jwt-token-${Math.random().toString(36).substring(7)}`,
    };

    return this.http.post<User>(`${this.apiUrl}/users`, newUser).pipe(
      tap((registeredUser) => {
        console.log('User registered:', registeredUser);
      }),
      catchError(this.handleError<User>('register'))
    );
  }

  login(username: string, password: string): Observable<User> {
    return this.http.get<User[]>(`${this.apiUrl}/users`).pipe(
      map((users) => {
        const user = users.find(
          (u) => u.username === username && u.password === password
        );
        if (user) {
          localStorage.setItem('currentUser', JSON.stringify(user));
          this.currentUserSubject.next(user);
          return user;
        } else {
          const err = new HttpErrorResponse({
            error: { message: 'Invalid username or password' },
            status: 401,
            statusText: 'Unauthorized',
            url: `${this.apiUrl}/users`
          });
          throw err;
        }
      }),
      catchError(this.handleError<User>('login'))
    );
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
    this.router.navigate(['/auth/login']);
  }

  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }

  getUserRole(): string | null {
    return this.currentUserSubject.value?.role || null;
  }

  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      console.error(`${operation} failed:`, error);
      let errorMessage = 'An unknown error occurred!';
      if (error.error instanceof ErrorEvent) {
        errorMessage = `Error: ${error.error.message}`;
      } else if (error.status === 401) {
        errorMessage = 'Unauthorized: Please log in again.';
        this.logout();
      } else if (error.status === 403) {
        errorMessage = 'Forbidden: You do not have permission to access this.';
      } else if (error.status === 404) {
        errorMessage = 'Not Found: The requested resource was not found.';
      } else if (error.status >= 500) {
        errorMessage = 'Server Error: Please try again later.';
      } else {
        errorMessage = `Server returned code ${error.status}: ${
          error.error?.message || error.statusText
        }`;
      }
      return throwError(() => new Error(errorMessage));
    };
  }
}
