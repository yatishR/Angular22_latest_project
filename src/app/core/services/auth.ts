
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  Observable,
  tap,
  map,
  finalize,
  shareReplay
} from 'rxjs';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  accessToken: string;
  data: {
    id: string;
    name: string;
    email: string;
    role?: string;
  };
}

export interface RegisterRequest {
    name: string;
    email:string;
    password:string
}

interface RefreshResponse {
  success: boolean;
  message: string;
  accessToken: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/auth';

  private refreshInFlight?: Observable<string>;

  // LOGIN
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(
        `${this.apiUrl}/login`,
        credentials,
        { withCredentials: true }
      )
      .pipe(
        tap(response => {
          if (response.accessToken) {
            localStorage.setItem('authToken', response.accessToken);
          }
        })
      );
  }

  register(userRequest:RegisterRequest):Observable<any>{
    debugger;
    return this.http.post(`${this.apiUrl}/register`,userRequest);
  }

  // REFRESH ACCESS TOKEN
  refreshAccessToken(): Observable<string> {

    if (!this.refreshInFlight) {

      this.refreshInFlight = this.http
        .post<RefreshResponse>(
          `${this.apiUrl}/refresh`,
          {},
          { withCredentials: true }
        )
        .pipe(
          map(response => response.accessToken),

          tap(newToken => {
            localStorage.setItem('authToken', newToken);
          }),

          finalize(() => {
            this.refreshInFlight = undefined;
          }),

          shareReplay(1)
        );
    }

    return this.refreshInFlight;
  }

  // LOGOUT
  logout(): Observable<unknown> {
    return this.http
      .post(
        `${this.apiUrl}/logout`,
        {},
        { withCredentials: true }
      )
      .pipe(
        tap(() => this.clearSession())
      );
  }

  // CLEAR LOCAL SESSION
  clearSession(): void {
    localStorage.removeItem('authToken');
  }

  // CHECK AUTHENTICATION
  isAuthenticated(): boolean {
    return !!localStorage.getItem('authToken');
  }
}
