import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { WeatherLocation, WeatherService } from '../weather.service';

@Component({
  selector: 'app-details',
  imports: [RouterLink],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent implements OnInit {
  location: WeatherLocation | undefined;
  requestedId: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private weatherService: WeatherService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.requestedId = params.get('id');
      const numericId = Number(this.requestedId);
      this.location = this.weatherService.getLocationById(numericId);
    });
  }
}
