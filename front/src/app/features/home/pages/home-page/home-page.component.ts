import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Component, inject, signal } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { HttpErrorResponse } from '@angular/common/http';
import { LanguageService } from '../../../../core/i18n/language.service';
import { ThemeService } from '../../../../core/services/theme.service';
import { HealthStatus, HealthStatusService } from '../../data-access/health-status.service';

@Component({
  selector: 'app-home-page',
  imports: [TranslatePipe],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css'
})
export class HomePageComponent {
  private readonly healthStatusService = inject(HealthStatusService);
  private readonly languageService = inject(LanguageService);
  private readonly translateService = inject(TranslateService);
  protected readonly themeService = inject(ThemeService);

  protected readonly isLoading = signal(true);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly status = signal<HealthStatus | null>(null);

  constructor() {
    this.healthStatusService
      .getStatus()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (status) => {
          this.status.set(status);
          this.errorMessage.set(null);
          this.isLoading.set(false);
        },
        error: (err: HttpErrorResponse) => {
          this.errorMessage.set(this.resolveErrorMessage(err));
          this.isLoading.set(false);
        }
      });
  }

  private resolveErrorMessage(error: HttpErrorResponse): string {
    const backendMessage = error.error?.message;

    if (typeof backendMessage === 'string' && backendMessage.trim()) {
      return backendMessage;
    }

    return this.translateService.instant('home.error.statusLoadFailed');
  }
}
