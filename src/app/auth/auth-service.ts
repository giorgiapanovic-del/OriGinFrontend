
import { Injectable, inject, signal, computed } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import {
  Observable,
  tap,
  catchError,
  of,
  switchMap
} from 'rxjs';

import {
  LoginRequest,
  RegisterRequest,
  AuthResponse
} from './auth-model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = 'http://localhost:8080/api/auth';

  // STATO AUTENTICAZIONE
  grant = signal({
    isLogged: false,
    isAdmin: false
  });

  // DATI UTENTE
  currentUser = signal<AuthResponse | null>(null);

  // STATO PUBBLICO
  isAuthenticated = computed(() => this.grant().isLogged);

  isAdmin = computed(() => this.grant().isAdmin);


  // LOGIN
  login(data: LoginRequest): Observable<AuthResponse> {

    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login`,
      data,
      {
        withCredentials: true
      }
    ).pipe(

      tap(response => this.setSession(response))

    );
  }


  // REGISTER
  register(data: RegisterRequest): Observable<AuthResponse> {

    return this.http.post<AuthResponse>(
      `${this.apiUrl}/register`,
      data,
      {
        withCredentials: true
      }
    );
  }


  // RIPRISTINO SESSIONE DOPO REFRESH
  restoreSession(): Observable<AuthResponse | null> {

    return this.http.get<void>(
      `${this.apiUrl}/csrf`,
      {
        withCredentials: true
      }
    ).pipe(

      switchMap(() =>
        this.http.get<AuthResponse>(
          `${this.apiUrl}/me`,
          {
            withCredentials: true
          }
        )
      ),

      tap(response => this.setSession(response)),

      catchError(() => {

        this.resetAll();

        return of(null);

      })

    );
  }


  // SALVATAGGIO SESSIONE
  private setSession(response: AuthResponse): void {

    this.currentUser.set(response);

    this.grant.set({

      isLogged: true,

      isAdmin: response.role === 'ADMIN'

    });
  }


  // LOGOUT
  logout(): Observable<void> {

    return this.http.post<void>(
      `${this.apiUrl}/logout`,
      {},
      {
        withCredentials: true
      }
    ).pipe(

      tap(() => this.resetAll())

    );
  }


  // RESET STATO
  resetAll(): void {

    this.grant.set({

      isLogged: false,

      isAdmin: false

    });

    this.currentUser.set(null);
  }

}
