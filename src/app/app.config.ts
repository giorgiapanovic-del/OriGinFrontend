
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  APP_INITIALIZER,
  inject
} from '@angular/core';

import {
  provideRouter
} from '@angular/router';

import {
  provideHttpClient,
  withInterceptors
} from '@angular/common/http';

import { firstValueFrom } from 'rxjs';

import { routes } from './app.routes';

import { AuthService } from './auth/auth-service';

import { authInterceptor } from './auth/auth-interceptor';


// RIPRISTINO AUTOMATICO SESSIONE
export function initializeAuth() {

  const authService = inject(AuthService);

  return () => firstValueFrom(
    authService.restoreSession()
  );

}


export const appConfig: ApplicationConfig = {

  providers: [

    provideBrowserGlobalErrorListeners(),

    provideRouter(routes),

    // HTTP + INTERCEPTOR
    provideHttpClient(
      withInterceptors([
        authInterceptor
      ])
    ),

    // RIPRISTINO LOGIN DOPO REFRESH
    {
      provide: APP_INITIALIZER,
      useFactory: initializeAuth,
      multi: true
    }

  ]

};
