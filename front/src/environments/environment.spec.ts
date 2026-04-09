import { environment } from './environment';

describe('environment', () => {
  it('should expose the api base url used by the frontend', () => {
    expect(environment.apiBaseUrl).toBe('/api');
  });

  it('should expose the actuator base url through the dedicated actuator proxy', () => {
    expect(environment.actuatorBaseUrl).toBe('/actuator');
  });
});
