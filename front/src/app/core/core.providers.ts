import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { EnvironmentProviders, Provider, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideTranslateService } from '@ngx-translate/core';
import { languageHeaderInterceptor } from './i18n/language-header.interceptor';

export function provideCore(): (Provider | EnvironmentProviders)[] {
  return [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([languageHeaderInterceptor])),
    provideTranslateService({
      lang: 'pt-BR',
      fallbackLang: 'en'
    })
  ];
}
