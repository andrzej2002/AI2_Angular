import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { HttpErrorComponent } from '../http-error/http-error.component';
import { ApiError, WeatherLocation, WeatherService } from '../weather.service';

@Component({
  selector: 'app-locations',
  imports: [
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatSlideToggleModule,
    MatProgressBarModule,
    HttpErrorComponent
  ],
  templateUrl: './locations.component.html',
  styleUrl: './locations.component.css'
})
export class LocationsComponent implements OnInit {
  locations: WeatherLocation[] = [];
  isLoading = false;
  error: ApiError | null = null;
  isAltStyle = false;

  constructor(private weatherService: WeatherService) {}

  ngOnInit(): void {
    this.loadLocations();
  }

  loadLocations(): void {
    this.isLoading = true;
    this.error = null;

    this.weatherService.getLocations().subscribe({
      next: locations => {
        this.locations = locations;
        this.isLoading = false;
      },
      error: (error: ApiError) => {
        this.error = error;
        this.isLoading = false;
      }
    });
  }
}
