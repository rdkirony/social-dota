import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';

export const THEME_PREFERENCES = ['light', 'dark'] as const;
export type ThemePreference = (typeof THEME_PREFERENCES)[number];

const THEME_PREFERENCE_STORAGE_KEY = 'social-dota-theme-preference';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly themePreferenceState = signal<ThemePreference>(this.readStoredThemePreference());

  readonly themePreference = this.themePreferenceState.asReadonly();
  readonly isDarkTheme = computed(() => this.themePreference() === 'dark');
  readonly currentThemeLabelKey = computed(() => `theme.${this.themePreference()}` as const);

  constructor() {
    effect(() => {
      const rootElement = this.document.documentElement;
      const theme = this.themePreference();

      rootElement.classList.toggle('dark', theme === 'dark');
      rootElement.style.colorScheme = theme;
    });
  }

  setThemePreference(preference: ThemePreference): void {
    this.themePreferenceState.set(preference);
    this.persistThemePreference(preference);
  }

  toggleTheme(): void {
    this.setThemePreference(this.isDarkTheme() ? 'light' : 'dark');
  }

  private readStoredThemePreference(): ThemePreference {
    const storedPreference = this.readStorageItem(THEME_PREFERENCE_STORAGE_KEY);

    return this.isThemePreference(storedPreference) ? storedPreference : 'dark';
  }

  private persistThemePreference(preference: ThemePreference): void {
    this.writeStorageItem(THEME_PREFERENCE_STORAGE_KEY, preference);
  }

  private readStorageItem(key: string): string | null {
    try {
      return this.document.defaultView?.localStorage?.getItem(key) ?? null;
    } catch {
      return null;
    }
  }

  private writeStorageItem(key: string, value: string): void {
    try {
      this.document.defaultView?.localStorage?.setItem(key, value);
    } catch {
      // Ignore storage access failures and keep the in-memory preference.
    }
  }

  private isThemePreference(value: string | null): value is ThemePreference {
    return value !== null && THEME_PREFERENCES.includes(value as ThemePreference);
  }
}
