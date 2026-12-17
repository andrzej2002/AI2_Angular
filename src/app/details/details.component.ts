import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { WeatherLocation, WeatherService } from '../weather.service';

@Component({
  selector: 'app-details',
  imports: [
    RouterLink,
    MatTableModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatSlideToggleModule
  ],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent implements OnInit {
  location: WeatherLocation | undefined;
  requestedId: string | null = null;
  isAltStyle = false;
  displayedColumns: string[] = ['date', 'celsius', 'humidity', 'pressure', 'description'];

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
