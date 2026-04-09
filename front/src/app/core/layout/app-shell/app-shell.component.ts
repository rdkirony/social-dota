import { NgClass } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../../i18n/language.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-shell',
  imports: [NgClass, RouterOutlet, TranslatePipe],
  templateUrl: './app-shell.component.html',
  styleUrl: './app-shell.component.css'
})
export class AppShellComponent {
  protected readonly languageService = inject(LanguageService);
  protected readonly router = inject(Router);
  protected readonly themeService = inject(ThemeService);
  protected readonly isMobileMenuOpen = signal(false);
  protected readonly isLanguageMenuOpen = signal(false);
  protected readonly languageOptions = [
    { code: 'en', label: 'EN' },
    { code: 'pt-BR', label: 'PT-BR' }
  ] as const;
  protected readonly menuItems = [
    {
      key: 'status',
      labelKey: 'app.menu.status',
      path: '/status'
    },
    {
      key: 'posts',
      labelKey: 'app.menu.posts',
      path: null
    },
    {
      key: 'discussions',
      labelKey: 'app.menu.discussions',
      path: null
    },
    {
      key: 'news',
      labelKey: 'app.menu.news',
      path: null
    },
    {
      key: 'liveMatches',
      labelKey: 'app.menu.liveMatches',
      path: null
    },
    {
      key: 'heroes',
      labelKey: 'app.menu.heroes',
      path: null
    }
  ] as const;

  protected navigateTo(path: string): void {
    this.closeMobileMenu();
    void this.router.navigateByUrl(path);
  }

  protected toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  protected openLanguageMenu(): void {
    this.isLanguageMenuOpen.set(true);
  }

  protected closeLanguageMenu(): void {
    this.isLanguageMenuOpen.set(false);
  }

  protected keepLanguageMenuOpen(event: MouseEvent): void {
    event.preventDefault();
  }

  protected setLanguage(language: string): void {
    this.languageService.setLanguage(language);
    this.closeLanguageMenu();
  }

  protected toggleMobileMenu(): void {
    this.isMobileMenuOpen.update((value) => !value);
  }

  protected closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }
}
