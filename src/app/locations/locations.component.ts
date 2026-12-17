import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WeatherLocation, WeatherService } from '../weather.service';

@Component({
  selector: 'app-locations',
  imports: [RouterLink],
  templateUrl: './locations.component.html',
  styleUrl: './locations.component.css'
})
export class LocationsComponent implements OnInit {
  locations: WeatherLocation[] = [];

  constructor(private weatherService: WeatherService) {}

  ngOnInit(): void {
    this.locations = this.weatherService.getLocations();
  }
}
