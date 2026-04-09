import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

interface ActuatorHealthResponse {
  status: string;
  components?: {
    db?: {
      status: string;
      details?: {
        database?: string;
        validationQuery?: string;
        result?: number;
      };
    };
  };
}

export interface DatabaseHealthStatus {
  status: string;
  database: string | null;
  validationQuery: string | null;
  result: number | null;
}

export interface HealthStatus {
  status: string;
  database: DatabaseHealthStatus | null;
}

@Injectable({
  providedIn: 'root'
})
export class HealthStatusService {
  private readonly http = inject(HttpClient);
  private readonly healthStatusUrl = `${environment.actuatorBaseUrl}/health`;

  getStatus(): Observable<HealthStatus> {
    return this.http
      .get<ActuatorHealthResponse>(this.healthStatusUrl)
      .pipe(
        map((response) => {
          const databaseComponent = response.components?.db;

          return {
            status: response.status,
            database: databaseComponent
              ? {
                  status: databaseComponent.status,
                  database: databaseComponent.details?.database ?? null,
                  validationQuery: databaseComponent.details?.validationQuery ?? null,
                  result: databaseComponent.details?.result ?? null
                }
              : null
          };
        })
      );
  }
}
