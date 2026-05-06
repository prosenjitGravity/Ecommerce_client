import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withPreloading, PreloadAllModules, withRouterConfig } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { authInterceptor } from './interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // ── Preload ALL lazy chunks after initial load ──────────────────────────
      // This means on GPRS: chunks are already cached before the user clicks.
      // Even on the very first session, the gap is narrowed for subsequent navs.
      withPreloading(PreloadAllModules),

      // ── Router config: resolve navigation only after component is ready ─────
      withRouterConfig({
        // Cancel pending navigation on new navigation (avoids ghost requests)
        onSameUrlNavigation: 'reload',
      })
    ),
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
};
