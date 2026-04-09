import { DOCUMENT } from '@angular/common';
import { computed, inject, Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { APP_TRANSLATIONS } from './app-translations';

const SUPPORTED_LANGUAGES = ['pt-BR', 'en'] as const;
type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly translateService = inject(TranslateService);
  private readonly activeLanguage = signal<SupportedLanguage>('en');

  readonly currentLanguage = this.activeLanguage.asReadonly();
  readonly currentLanguageLabel = computed(() => (this.currentLanguage() === 'pt-BR' ? 'PT-BR' : 'EN'));
  readonly nextLanguage = computed<SupportedLanguage>(() => (this.currentLanguage() === 'pt-BR' ? 'en' : 'pt-BR'));
  readonly nextLanguageLabel = computed(() => (this.nextLanguage() === 'pt-BR' ? 'PT-BR' : 'EN'));
  readonly currentLocale = computed(() => this.currentLanguage());

  constructor() {
    this.translateService.addLangs([...SUPPORTED_LANGUAGES]);
    this.translateService.setTranslation('pt-BR', APP_TRANSLATIONS['pt-BR']);
    this.translateService.setTranslation('en', APP_TRANSLATIONS.en);
    this.translateService.setFallbackLang('en');
    this.applyLanguage(this.currentLanguage());
  }

  toggleLanguage(): void {
    this.setLanguage(this.nextLanguage());
  }

  setLanguage(language: string): void {
    const resolvedLanguage = this.normalizeLanguage(language);
    this.activeLanguage.set(resolvedLanguage);
    this.applyLanguage(resolvedLanguage);
  }

  private applyLanguage(language: SupportedLanguage): void {
    this.translateService.use(language);
    this.document.documentElement.lang = language;
  }
  private normalizeLanguage(language: string | undefined): SupportedLanguage {
    if (!language) {
      return 'en';
    }

    return language.toLowerCase().startsWith('pt') ? 'pt-BR' : 'en';
  }
}
