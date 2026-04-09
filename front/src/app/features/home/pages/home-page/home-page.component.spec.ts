import { TestBed } from '@angular/core/testing';
import { of, Subject, throwError } from 'rxjs';
import { LanguageService } from '../../../../core/i18n/language.service';
import { provideCore } from '../../../../core/core.providers';
import { ThemeService } from '../../../../core/services/theme.service';
import { HealthStatus, HealthStatusService } from '../../data-access/health-status.service';
import { HomePageComponent } from './home-page.component';

describe('HomePageComponent', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = '';
    document.documentElement.style.colorScheme = '';
  });

  it('should render the loading state while the status request is in flight', () => {
    const response$ = new Subject<HealthStatus>();

    TestBed.configureTestingModule({
      imports: [HomePageComponent],
      providers: [
        ...provideCore(),
        ThemeService,
        {
          provide: HealthStatusService,
          useValue: {
            getStatus: () => response$.asObservable()
          }
        }
      ]
    });

    const fixture = TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Checking the API');
    expect(compiled.textContent).toContain('Refreshing community telemetry');
  });

  it('should render the loading state in portuguese after switching the active language', () => {
    const response$ = new Subject<HealthStatus>();

    TestBed.configureTestingModule({
      imports: [HomePageComponent],
      providers: [
        ...provideCore(),
        ThemeService,
        {
          provide: HealthStatusService,
          useValue: {
            getStatus: () => response$.asObservable()
          }
        }
      ]
    });

    const languageService = TestBed.inject(LanguageService);
    languageService.setLanguage('pt-BR');

    const fixture = TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Consultando a API');
    expect(compiled.textContent).toContain('Atualizando a telemetria da comunidade');
  });

  it('should render the api status details after a successful response', () => {
    TestBed.configureTestingModule({
      imports: [HomePageComponent],
      providers: [
        ...provideCore(),
        ThemeService,
        {
          provide: HealthStatusService,
          useValue: {
            getStatus: () => responseOf({
              status: 'UP',
              database: {
                status: 'UP',
                database: 'PostgreSQL',
                validationQuery: 'SELECT 1',
                result: 1
              }
            })
          }
        }
      ]
    });

    const fixture = TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const databaseCard = compiled.querySelector('[data-testid="database-card"]');

    expect(compiled.textContent).toContain('API online');
    expect(compiled.textContent).toContain('UP');
    expect(compiled.textContent).toContain('PostgreSQL');
    expect(compiled.textContent).toContain('SELECT 1');
    expect(databaseCard?.getAttribute('class')).toContain('bg-slate-50/95');
  });

  it('should render the current dark theme from the core theme service by default', () => {
    TestBed.configureTestingModule({
      imports: [HomePageComponent],
      providers: [
        ...provideCore(),
        ThemeService,
        {
          provide: HealthStatusService,
          useValue: {
            getStatus: () => responseOf({
              status: 'UP',
              database: {
                status: 'UP',
                database: 'PostgreSQL',
                validationQuery: 'SELECT 1',
                result: 1
              }
            })
          }
        }
      ]
    });

    const fixture = TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Dark');
  });

  it('should render dark-mode Tailwind classes for the status cards', () => {
    TestBed.configureTestingModule({
      imports: [HomePageComponent],
      providers: [
        ...provideCore(),
        ThemeService,
        {
          provide: HealthStatusService,
          useValue: {
            getStatus: () => responseOf({
              status: 'UP',
              database: {
                status: 'UP',
                database: 'PostgreSQL',
                validationQuery: 'SELECT 1',
                result: 1
              }
            })
          }
        }
      ]
    });

    const themeService = TestBed.inject(ThemeService);
    themeService.setThemePreference('dark');

    const fixture = TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const statusCard = compiled.querySelector('[data-testid="status-card"]');
    const databaseCard = compiled.querySelector('[data-testid="database-card"]');

    expect(statusCard?.getAttribute('class')).toContain('dark:bg-red-900/40');
    expect(databaseCard?.getAttribute('class')).toContain('dark:bg-slate-950');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(compiled.textContent).toContain('UP');
  });

  it('should render an error message when the request fails', () => {
    TestBed.configureTestingModule({
      imports: [HomePageComponent],
      providers: [
        ...provideCore(),
        ThemeService,
        {
          provide: HealthStatusService,
          useValue: {
            getStatus: () => throwError(() => new Error('network'))
          }
        }
      ]
    });

    const fixture = TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Unable to load the status');
    expect(compiled.textContent).toContain('Try again in a moment');
  });

  it('should render fallback database messaging when actuator health has no db component', () => {
    TestBed.configureTestingModule({
      imports: [HomePageComponent],
      providers: [
        ...provideCore(),
        ThemeService,
        {
          provide: HealthStatusService,
          useValue: {
            getStatus: () => responseOf({
              status: 'UP',
              database: null
            })
          }
        }
      ]
    });

    const fixture = TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Database information is unavailable');
  });

  it('should render a translated fallback database message in portuguese', () => {
    TestBed.configureTestingModule({
      imports: [HomePageComponent],
      providers: [
        ...provideCore(),
        ThemeService,
        {
          provide: HealthStatusService,
          useValue: {
            getStatus: () => responseOf({
              status: 'UP',
              database: null
            })
          }
        }
      ]
    });

    const languageService = TestBed.inject(LanguageService);
    languageService.setLanguage('pt-BR');

    const fixture = TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Informacoes do banco indisponiveis');
  });
});

function responseOf(status: HealthStatus) {
  return of(status);
}
