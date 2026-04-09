import { TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { LanguageService } from '../../core/i18n/language.service';
import { UtcDateTimePipe } from './utc-date-time.pipe';

describe('UtcDateTimePipe', () => {
  it('should format iso dates using english and utc by default', () => {
    TestBed.configureTestingModule({
      providers: [provideTranslateService(), LanguageService, UtcDateTimePipe]
    });

    const pipe = TestBed.inject(UtcDateTimePipe);

    const result = pipe.transform('2026-04-04T03:00:00Z');

    expect(result).toContain('2026');
    expect(result.toLowerCase()).toContain('saturday');
  });

  it('should format iso dates using pt-BR when the active language changes', () => {
    TestBed.configureTestingModule({
      providers: [provideTranslateService(), LanguageService, UtcDateTimePipe]
    });

    const languageService = TestBed.inject(LanguageService);
    const pipe = TestBed.inject(UtcDateTimePipe);
    languageService.setLanguage('pt-BR');

    const result = pipe.transform('2026-04-04T03:00:00Z');

    expect(result).toContain('2026');
    expect(result.toLowerCase()).toContain('sábado');
  });

  it('should return an empty string when no value is provided', () => {
    TestBed.configureTestingModule({
      providers: [provideTranslateService(), LanguageService, UtcDateTimePipe]
    });

    const pipe = TestBed.inject(UtcDateTimePipe);

    expect(pipe.transform('')).toBe('');
  });
});
