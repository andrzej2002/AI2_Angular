import { Injectable } from '@angular/core';

export interface Measurement {
  date: string;
  celsius: number;
  humidity: number;
  pressure: number;
  description: string;
}

export interface WeatherLocation {
  id: number;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  measurements: Measurement[];
}

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private readonly locationsStub: WeatherLocation[] = [
    {
      id: 1,
      city: 'Szczecin',
      country: 'Polska',
      latitude: 53.4285,
      longitude: 14.5528,
      measurements: [
        { date: '2026-12-15', celsius: 3.5, humidity: 82, pressure: 1012, description: 'Pochmurno' },
        { date: '2026-12-16', celsius: 1.8, humidity: 78, pressure: 1016, description: 'Przejaśnienia' },
        { date: '2026-12-17', celsius: 2.4, humidity: 85, pressure: 1009, description: 'Lekki deszcz' }
      ]
    },
    {
      id: 2,
      city: 'Gdańsk',
      country: 'Polska',
      latitude: 54.3520,
      longitude: 18.6466,
      measurements: [
        { date: '2026-12-15', celsius: 2.0, humidity: 88, pressure: 1010, description: 'Wietrznie' },
        { date: '2026-12-16', celsius: 0.5, humidity: 80, pressure: 1014, description: 'Zachmurzenie umiarkowane' }
      ]
    },
    {
      id: 3,
      city: 'Berlin',
      country: 'Niemcy',
      latitude: 52.5200,
      longitude: 13.4050,
      measurements: [
        { date: '2026-12-15', celsius: 4.2, humidity: 75, pressure: 1015, description: 'Słonecznie z chmurami' },
        { date: '2026-12-17', celsius: 3.1, humidity: 79, pressure: 1011, description: 'Mglisto' }
      ]
    }
  ];

  getLocations(): WeatherLocation[] {
    return this.locationsStub;
  }

  getLocationById(id: number): WeatherLocation | undefined {
    return this.locationsStub.find(location => location.id === id);
  }
}
