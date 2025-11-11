import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { MockApiInterceptor } from './interceptors/mock-api.interceptor';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { currentContactReducer, listContactsPaginationReducer } from './store/contacts.state';
import { providePrimeNG } from 'primeng/config';
import Material from '@primeuix/themes/material';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { environment } from './environments/environment';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({eventCoalescing: true}),
    provideRouter(routes),
    provideHttpClient(withInterceptorsFromDi()),
    ...(environment.useMockApi)?[{
      provide: HTTP_INTERCEPTORS,
      useClass: MockApiInterceptor,
      multi: true
    }]:[],
    provideStore(
      {
        listContactsPagination: listContactsPaginationReducer,
        currentContact: currentContactReducer
      }
    ),
    provideEffects(),
    provideAnimationsAsync(),
    providePrimeNG(
      {
        theme: {
          preset: Material,
          options: {
            darkModeSelector: false
          }
        }
      }
    )
  ],
};
