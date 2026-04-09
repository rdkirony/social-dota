import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = '';
    document.documentElement.style.colorScheme = '';
  });

  it('should default to the dark theme and sync the root html class', () => {
    TestBed.configureTestingModule({
      providers: [ThemeService]
    });

    const service = TestBed.inject(ThemeService);
    TestBed.flushEffects();

    expect(service.themePreference()).toBe('dark');
    expect(service.isDarkTheme()).toBe(true);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(document.documentElement.style.colorScheme).toBe('dark');
  });

  it('should load a persisted dark preference and sync the root html class', () => {
    localStorage.setItem('social-dota-theme-preference', 'dark');

    TestBed.configureTestingModule({
      providers: [ThemeService]
    });

    const service = TestBed.inject(ThemeService);
    TestBed.flushEffects();

    expect(service.themePreference()).toBe('dark');
    expect(service.isDarkTheme()).toBe(true);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(document.documentElement.style.colorScheme).toBe('dark');
  });

  it('should persist explicit theme changes', () => {
    TestBed.configureTestingModule({
      providers: [ThemeService]
    });

    const service = TestBed.inject(ThemeService);

    service.setThemePreference('dark');
    TestBed.flushEffects();

    expect(localStorage.getItem('social-dota-theme-preference')).toBe('dark');
    expect(service.currentThemeLabelKey()).toBe('theme.dark');
  });

  it('should toggle from dark to light and persist the result', () => {
    TestBed.configureTestingModule({
      providers: [ThemeService]
    });

    const service = TestBed.inject(ThemeService);
    TestBed.flushEffects();

    service.toggleTheme();
    TestBed.flushEffects();

    expect(service.themePreference()).toBe('light');
    expect(service.isDarkTheme()).toBe(false);
    expect(localStorage.getItem('social-dota-theme-preference')).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(document.documentElement.style.colorScheme).toBe('light');
  });

  it('should load a persisted light preference', () => {
    localStorage.setItem('social-dota-theme-preference', 'light');
    TestBed.configureTestingModule({
      providers: [ThemeService]
    });

    const service = TestBed.inject(ThemeService);
    TestBed.flushEffects();

    expect(service.themePreference()).toBe('light');
    expect(service.isDarkTheme()).toBe(false);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(document.documentElement.style.colorScheme).toBe('light');
  });
});
