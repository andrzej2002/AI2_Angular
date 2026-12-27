import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { ApiError, LocationDetails, WeatherLocation, WeatherService } from './weather.service';

describe('WeatherService', () => {
  const api = 'http://localhost:53736/api';
  const szczecin = { id: 1, city: 'Szczecin', country: 'Polska', latitude: 53.4, longitude: 14.5 };
  let service: WeatherService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(WeatherService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should unwrap the HAL collection of locations', () => {
    let result: WeatherLocation[] | undefined;
    service.getLocations().subscribe(locations => (result = locations));

    http.expectOne(`${api}/locations?size=100&sort=id`).flush({ _embedded: { locations: [szczecin] } });

    expect(result).toEqual([szczecin]);
  });

  it('should load a location and its measurements sorted by date', () => {
    let result: LocationDetails | undefined;
    service.getLocationDetails('1').subscribe(location => (result = location));

    http.expectOne(`${api}/locations/1`).flush(szczecin);
    http.expectOne(`${api}/locations/1/measurements`).flush({
      _embedded: {
        measurements: [
          { id: 2, date: '2026-12-16', celsius: 1.8 },
          { id: 1, date: '2026-12-15', celsius: 3.5 }
        ]
      }
    });

    expect(result?.city).toBe('Szczecin');
    expect(result?.measurements.map(m => m.id)).toEqual([1, 2]);
  });

  [
    { status: 400, title: 'Nieprawidłowe dane' },
    { status: 404, title: 'Nie znaleziono zasobu' },
    { status: 500, title: 'Błąd wewnętrzny serwera' }
  ].forEach(({ status, title }) => {
    it(`should describe HTTP ${status}`, () => {
      let error: ApiError | undefined;
      service.getLocationDetails('x').subscribe({ error: e => (error = e) });

      http.expectOne(`${api}/locations/x`).flush(null, { status, statusText: 'error' });

      expect(error?.status).toBe(status);
      expect(error?.title).toBe(title);
    });
  });

  it('should describe a missing connection as status 0', () => {
    let error: ApiError | undefined;
    service.getLocations().subscribe({ error: e => (error = e) });

    http.expectOne(`${api}/locations?size=100&sort=id`).error(new ProgressEvent('error'));

    expect(error?.status).toBe(0);
    expect(error?.title).toBe('Brak połączenia z serwerem');
  });
});
