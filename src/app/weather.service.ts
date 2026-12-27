import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, switchMap, throwError } from 'rxjs';

/** Pola encji Measurement z backendu. */
export interface Measurement {
  id: number;
  date: string;
  celsius: number;
}

/** Pola encji Location z backendu (pomiary są osobnym zasobem HAL). */
export interface WeatherLocation {
  id: number;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface LocationDetails extends WeatherLocation {
  measurements: Measurement[];
}

/** Kolekcja w formacie HAL zwracana przez Spring Data REST. */
interface HalCollection<K extends string, T> {
  _embedded?: Partial<Record<K, T[]>>;
}

/** Błąd HTTP zamieniony na komunikat dla użytkownika. */
export interface ApiError {
  status: number;
  title: string;
  message: string;
}

const API_URL = 'http://localhost:53736/api';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  constructor(private http: HttpClient) {}

  /** GET /api/locations */
  getLocations(): Observable<WeatherLocation[]> {
    return this.http
      .get<HalCollection<'locations', WeatherLocation>>(`${API_URL}/locations`, {
        params: { size: 100, sort: 'id' }
      })
      .pipe(
        map(response => response._embedded?.locations ?? []),
        catchError(toApiError)
      );
  }

  /** GET /api/locations/{id}, a po sukcesie GET /api/locations/{id}/measurements */
  getLocationDetails(id: string): Observable<LocationDetails> {
    const url = `${API_URL}/locations/${encodeURIComponent(id)}`;

    return this.http.get<WeatherLocation>(url).pipe(
      switchMap(location =>
        this.http.get<HalCollection<'measurements', Measurement>>(`${url}/measurements`).pipe(
          map(response => ({
            ...location,
            measurements: [...(response._embedded?.measurements ?? [])]
              .sort((a, b) => a.date.localeCompare(b.date))
          }))
        )
      ),
      catchError(toApiError)
    );
  }
}

/** Wspólna obsługa błędów HTTP dla wszystkich zapytań. */
function toApiError(error: HttpErrorResponse): Observable<never> {
  console.error(`Błąd HTTP ${error.status}: ${error.url}`, error);
  return throwError(() => ({ status: error.status, ...describeError(error.status) }) as ApiError);
}

function describeError(status: number): Omit<ApiError, 'status'> {
  if (status === 0) {
    return {
      title: 'Brak połączenia z serwerem',
      message: 'Nie udało się połączyć z backendem. Sprawdź, czy aplikacja Spring Boot jest uruchomiona.'
    };
  }
  if (status === 400) {
    return {
      title: 'Nieprawidłowe dane',
      message: 'Serwer odrzucił zapytanie, ponieważ zawiera nieprawidłowe dane (np. zły format identyfikatora).'
    };
  }
  if (status === 404) {
    return {
      title: 'Nie znaleziono zasobu',
      message: 'Lokalizacja o podanym identyfikatorze nie istnieje.'
    };
  }
  if (status >= 500) {
    return {
      title: 'Błąd wewnętrzny serwera',
      message: 'Serwer nie mógł obsłużyć zapytania. Spróbuj ponownie później.'
    };
  }
  return {
    title: 'Nieoczekiwany błąd',
    message: 'Nie udało się pobrać danych z serwera.'
  };
}
