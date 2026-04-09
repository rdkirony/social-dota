import { Pipe, PipeTransform, inject } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';

@Pipe({
  name: 'utcDateTime',
  pure: false
})
export class UtcDateTimePipe implements PipeTransform {
  private readonly languageService = inject(LanguageService);

  transform(value: string): string {
    if (!value) {
      return '';
    }

    return new Intl.DateTimeFormat(this.languageService.currentLocale(), {
      dateStyle: 'full',
      timeStyle: 'short',
      timeZone: 'UTC'
    }).format(new Date(value));
  }
}
