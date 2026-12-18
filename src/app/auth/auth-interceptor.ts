
import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const isBackendRequest =
    req.url.startsWith('http://localhost:8080/');

  if (!isBackendRequest) {
    return next(req);
  }

  // Lettura cookie CSRF
  const csrfCookie = document.cookie
    .split(';')
    .map(cookie => cookie.trim())
    .find(cookie => cookie.startsWith('XSRF-TOKEN='));

  const csrfToken = csrfCookie
    ? decodeURIComponent(
        csrfCookie.substring('XSRF-TOKEN='.length)
      )
    : null;

  let headers = req.headers;

  // Aggiunge il token per tutte le richieste non sicure
  const unsafeMethod = ![
    'GET',
    'HEAD',
    'OPTIONS',
    'TRACE'
  ].includes(req.method.toUpperCase());

  if (unsafeMethod && csrfToken) {

    headers = headers.set(
      'X-XSRF-TOKEN',
      csrfToken
    );

  }

  // Non stampare mai il valore del token nella console
  console.debug(
    '[AUTH INTERCEPTOR]',
    req.method,
    req.url,
    'CSRF presente:',
    !!csrfToken
  );

  return next(
    req.clone({
      withCredentials: true,
      headers
    })
  );

};
