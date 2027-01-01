
import {
  ApplicationConfig,
  isDevMode,
  LOCALE_ID,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, inject } from '@angular/core';

import { provideRouter } from '@angular/router';
import {
  provideClientHydration,
  withEventReplay
} from '@angular/platform-browser';

import { provideTransloco } from '@jsverse/transloco';

import { routes } from './app.routes';
import { TranslocoHttpLoader } from './transloco-loader';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),

    provideZonelessChangeDetection(),

    provideRouter(routes),

    provideClientHydration(withEventReplay()),

    {
      provide: LOCALE_ID,
      useValue: 'es-ES'
    },

    provideTransloco({
      config: {
        availableLangs: ['en', 'es', 'ca', 'eu', 'fr'],
        defaultLang: 'es',
        reRenderOnLangChange: true,
        prodMode: !isDevMode(),
      },
      loader: TranslocoHttpLoader
    }),

    {
      provide: 'INITIAL_LANG',
      useFactory: () => {
        const platformId = inject(PLATFORM_ID);

        if (isPlatformBrowser(platformId)) {
          return localStorage.getItem('lang') || 'es';
        }
        return 'es';
      }
    }
  ]
};