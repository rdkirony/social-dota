import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { LanguageService } from './language.service';

export const languageHeaderInterceptor: HttpInterceptorFn = (request, next) => {
  const languageService = inject(LanguageService);

  return next(
    request.clone({
      setHeaders: {
        'Accept-Language': languageService.currentLanguage()
      }
    })
  );
};
