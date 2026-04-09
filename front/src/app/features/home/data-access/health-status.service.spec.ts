import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { LanguageService } from '../../../../app/core/i18n/language.service';
import { provideCore } from '../../../../app/core/core.providers';
import { environment } from '../../../../environments/environment';
import { HealthStatusService } from './health-status.service';

describe('HealthStatusService', () => {
  it('should request the actuator health endpoint from the configured actuator environment without api version headers', () => {
    TestBed.configureTestingModule({
      providers: [...provideCore(), provideHttpClient(), provideHttpClientTesting(), HealthStatusService]
    });

    const service = TestBed.inject(HealthStatusService);
    const httpTesting = TestBed.inject(HttpTestingController);

    service.getStatus().subscribe();

    const request = httpTesting.expectOne(`${environment.actuatorBaseUrl}/health`);

    expect(request.request.method).toBe('GET');
    expect(request.request.headers.has('API-Version')).toBe(false);
    expect(request.request.headers.get('Accept-Language')).toBe('en');
    expect(request.request.responseType).toBe('json');

    request.flush({
      status: 'UP',
      components: {
        db: {
          status: 'UP',
          details: {
            database: 'PostgreSQL',
            validationQuery: 'SELECT 1',
            result: 1
          }
        }
      }
    });

    httpTesting.verify();
  });

  it('should map the actuator health response including database details', () => {
    TestBed.configureTestingModule({
      providers: [...provideCore(), provideHttpClient(), provideHttpClientTesting(), HealthStatusService]
    });

    const service = TestBed.inject(HealthStatusService);
    const httpTesting = TestBed.inject(HttpTestingController);

    let responseValue: unknown;

    service.getStatus().subscribe((response) => {
      responseValue = response;
    });

    const request = httpTesting.expectOne(`${environment.actuatorBaseUrl}/health`);

    request.flush({
      status: 'DOWN',
      components: {
        db: {
          status: 'UP',
          details: {
            database: 'PostgreSQL',
            validationQuery: 'SELECT 1',
            result: 1
          }
        }
      }
    });

    expect(responseValue).toEqual({
      status: 'DOWN',
      database: {
        status: 'UP',
        database: 'PostgreSQL',
        validationQuery: 'SELECT 1',
        result: 1
      }
    });

    httpTesting.verify();
  });

  it('should send the active ui language to the backend through the accept-language header', () => {
    TestBed.configureTestingModule({
      providers: [...provideCore(), provideHttpClient(), provideHttpClientTesting(), HealthStatusService]
    });

    const service = TestBed.inject(HealthStatusService);
    const httpTesting = TestBed.inject(HttpTestingController);
    const languageService = TestBed.inject(LanguageService);
    languageService.setLanguage('en');

    service.getStatus().subscribe();

    const request = httpTesting.expectOne(`${environment.actuatorBaseUrl}/health`);

    expect(request.request.headers.get('Accept-Language')).toBe('en');

    request.flush({
      status: 'UP'
    });

    httpTesting.verify();
  });
});
