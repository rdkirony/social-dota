import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { provideCore } from '../../core.providers';
import { LanguageService } from '../../i18n/language.service';
import { ThemeService } from '../../services/theme.service';
import { AppShellComponent } from './app-shell.component';

describe('AppShellComponent', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = '';
    document.documentElement.style.colorScheme = '';
  });

  it('should render the compact app bar menu in english by default', () => {
    TestBed.configureTestingModule({
      imports: [AppShellComponent],
      providers: [provideRouter([]), ...provideCore()]
    });

    const fixture = TestBed.createComponent(AppShellComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const desktopNav = compiled.querySelector('[data-testid="desktop-nav"]');
    const themeButton = compiled.querySelector<HTMLButtonElement>('[data-testid="toggle-theme-button"]');
    const languageButton = compiled.querySelector<HTMLButtonElement>('[data-testid="language-menu-trigger"]');
    const languageMenu = compiled.querySelector<HTMLElement>('[data-testid="language-menu"]');

    expect(compiled.textContent).toContain('Social Dota');
    expect(compiled.textContent).toContain('Status');
    expect(compiled.textContent).toContain('Posts');
    expect(compiled.textContent).toContain('Discussions');
    expect(compiled.textContent).toContain('News');
    expect(compiled.textContent).toContain('Live Matches');
    expect(compiled.textContent).toContain('Heroes');
    expect(compiled.textContent).not.toContain('Current language: EN');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(desktopNav?.getAttribute('aria-label')).toBe('Primary');
    expect(themeButton?.getAttribute('aria-label')).toBe('Light mode');
    expect(themeButton?.querySelector('svg')).not.toBeNull();
    expect(languageButton?.getAttribute('aria-label')).toBe('Change language');
    expect(languageMenu?.className).not.toContain('pb-3');
  });

  it('should render a clean desktop layout with separate top and navigation rows', () => {
    TestBed.configureTestingModule({
      imports: [AppShellComponent],
      providers: [provideRouter([]), ...provideCore()]
    });

    const fixture = TestBed.createComponent(AppShellComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const desktopTopRow = compiled.querySelector('[data-testid="desktop-top-row"]');
    const desktopNavRow = compiled.querySelector('[data-testid="desktop-nav-row"]');
    const brand = compiled.querySelector('[data-testid="app-brand"]');

    expect(desktopTopRow).not.toBeNull();
    expect(desktopNavRow).not.toBeNull();
    expect(brand).not.toBeNull();
    expect(desktopTopRow?.textContent).not.toContain('StatusPosts');
    expect(desktopNavRow?.textContent).toContain('Status');
    expect(desktopNavRow?.textContent).toContain('Posts');
  });

  it('should render the compact app bar menu in portuguese after switching the language', () => {
    TestBed.configureTestingModule({
      imports: [AppShellComponent],
      providers: [provideRouter([]), ...provideCore()]
    });

    const languageService = TestBed.inject(LanguageService);
    languageService.setLanguage('pt-BR');

    const fixture = TestBed.createComponent(AppShellComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const themeButton = compiled.querySelector<HTMLButtonElement>('[data-testid="toggle-theme-button"]');

    expect(compiled.textContent).toContain('Status');
    expect(compiled.textContent).toContain('Publicacoes');
    expect(compiled.textContent).toContain('Discussoes');
    expect(compiled.textContent).toContain('Noticias');
    expect(compiled.textContent).toContain('Partidas ao vivo');
    expect(compiled.textContent).toContain('Herois');
    expect(compiled.textContent).not.toContain('Idioma atual: PT-BR');
    expect(themeButton?.getAttribute('aria-label')).toBe('Modo claro');
  });

  it('should navigate to the status route when the status menu item is clicked', () => {
    TestBed.configureTestingModule({
      imports: [AppShellComponent],
      providers: [provideRouter([]), ...provideCore()]
    });

    const router = TestBed.inject(Router);
    const navigateSpy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);

    const fixture = TestBed.createComponent(AppShellComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const statusLink = compiled.querySelector<HTMLButtonElement>('[data-testid="menu-status-link"]');

    statusLink?.click();

    expect(navigateSpy).toHaveBeenCalledWith('/status');
  });

  it('should show future sections as disabled and not navigate when they are clicked', () => {
    TestBed.configureTestingModule({
      imports: [AppShellComponent],
      providers: [provideRouter([]), ...provideCore()]
    });

    const router = TestBed.inject(Router);
    const navigateSpy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);

    const fixture = TestBed.createComponent(AppShellComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const disabledMenuItem = compiled.querySelector<HTMLButtonElement>('[data-testid="menu-posts-link"]');

    expect(disabledMenuItem?.disabled).toBe(true);
    expect(disabledMenuItem?.getAttribute('aria-disabled')).toBe('true');

    disabledMenuItem?.click();

    expect(navigateSpy).not.toHaveBeenCalled();
  });

  it('should toggle the theme from the top bar and sync the root html class', () => {
    TestBed.configureTestingModule({
      imports: [AppShellComponent],
      providers: [provideRouter([]), ...provideCore()]
    });

    const themeService = TestBed.inject(ThemeService);
    const toggleThemeSpy = vi.spyOn(themeService, 'toggleTheme');

    const fixture = TestBed.createComponent(AppShellComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const toggleButton = compiled.querySelector<HTMLButtonElement>('[data-testid="toggle-theme-button"]');
    const themeIcon = compiled.querySelector('[data-testid="theme-toggle-icon"]');

    expect(toggleButton?.getAttribute('aria-label')).toBe('Light mode');
    expect(themeIcon?.querySelector('svg')).not.toBeNull();
    toggleButton?.click();
    fixture.detectChanges();

    expect(toggleThemeSpy).toHaveBeenCalled();
    expect(themeService.themePreference()).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('should show language options on hover and switch the active language', () => {
    TestBed.configureTestingModule({
      imports: [AppShellComponent],
      providers: [provideRouter([]), ...provideCore()]
    });

    const languageService = TestBed.inject(LanguageService);
    const setLanguageSpy = vi.spyOn(languageService, 'setLanguage');

    const fixture = TestBed.createComponent(AppShellComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const languageMenu = compiled.querySelector<HTMLElement>('[data-testid="language-menu"]');
    const languageButton = compiled.querySelector<HTMLButtonElement>('[data-testid="language-menu-trigger"]');

    languageMenu?.dispatchEvent(new Event('mouseenter'));
    fixture.detectChanges();

    const portugueseOption = compiled.querySelector<HTMLButtonElement>('[data-testid="language-option-pt-BR"]');

    expect(compiled.querySelector('[data-testid="language-menu-panel"]')).not.toBeNull();

    portugueseOption?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    portugueseOption?.click();
    fixture.detectChanges();

    expect(setLanguageSpy).toHaveBeenCalledWith('pt-BR');
    expect(compiled.textContent).toContain('Publicacoes');
    expect(languageButton?.getAttribute('aria-label')).toBe('Mudar idioma');
  });

  it('should keep the language menu open while moving from the trigger to the dropdown panel', () => {
    TestBed.configureTestingModule({
      imports: [AppShellComponent],
      providers: [provideRouter([]), ...provideCore()]
    });

    const fixture = TestBed.createComponent(AppShellComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const languageMenu = compiled.querySelector<HTMLElement>('[data-testid="language-menu"]');

    languageMenu?.dispatchEvent(new Event('mouseenter'));
    fixture.detectChanges();

    expect(compiled.querySelector('[data-testid="language-menu-panel"]')).not.toBeNull();

    const languagePanel = compiled.querySelector<HTMLElement>('[data-testid="language-menu-panel"]');
    languagePanel?.dispatchEvent(new Event('mouseenter'));
    fixture.detectChanges();

    expect(compiled.querySelector('[data-testid="language-menu-panel"]')).not.toBeNull();
  });

  it('should open and close the mobile menu from the hamburger button', () => {
    TestBed.configureTestingModule({
      imports: [AppShellComponent],
      providers: [provideRouter([]), ...provideCore()]
    });

    const fixture = TestBed.createComponent(AppShellComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const menuButton = compiled.querySelector<HTMLButtonElement>('[data-testid="mobile-menu-toggle"]');

    expect(compiled.querySelector('[data-testid="mobile-menu-panel"]')).toBeNull();

    menuButton?.click();
    fixture.detectChanges();

    expect(compiled.querySelector('[data-testid="mobile-menu-panel"]')).not.toBeNull();
    expect(menuButton?.getAttribute('aria-expanded')).toBe('true');

    menuButton?.click();
    fixture.detectChanges();

    expect(compiled.querySelector('[data-testid="mobile-menu-panel"]')).toBeNull();
    expect(menuButton?.getAttribute('aria-expanded')).toBe('false');
  });

  it('should render theme and language controls inside the mobile menu panel', () => {
    TestBed.configureTestingModule({
      imports: [AppShellComponent],
      providers: [provideRouter([]), ...provideCore()]
    });

    const fixture = TestBed.createComponent(AppShellComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const menuButton = compiled.querySelector<HTMLButtonElement>('[data-testid="mobile-menu-toggle"]');

    menuButton?.click();
    fixture.detectChanges();

    const mobilePanel = compiled.querySelector('[data-testid="mobile-menu-panel"]');

    expect(mobilePanel?.querySelector('[data-testid="mobile-theme-toggle"] svg')).not.toBeNull();
    expect(mobilePanel?.querySelector('[data-testid="mobile-language-option-en"]')).not.toBeNull();
    expect(mobilePanel?.querySelector('[data-testid="mobile-language-option-pt-BR"]')).not.toBeNull();
  });
});
