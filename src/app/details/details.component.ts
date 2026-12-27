import { Component, DestroyRef, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { BehaviorSubject, EMPTY, catchError, combineLatest, switchMap } from 'rxjs';
import { HttpErrorComponent } from '../http-error/http-error.component';
import { ApiError, LocationDetails, WeatherService } from '../weather.service';

@Component({
  selector: 'app-details',
  imports: [
    RouterLink,
    MatTableModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatSlideToggleModule,
    MatProgressBarModule,
    HttpErrorComponent
  ],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent implements OnInit {
  location: LocationDetails | null = null;
  isLoading = false;
  error: ApiError | null = null;
  requestedId: string | null = null;
  isAltStyle = false;
  displayedColumns: string[] = ['date', 'celsius'];

  private readonly reload$ = new BehaviorSubject<void>(undefined);

  constructor(
    private route: ActivatedRoute,
    private weatherService: WeatherService,
    private destroyRef: DestroyRef
  ) {}

  ngOnInit(): void {
    // switchMap anuluje poprzednie zapytanie, gdy zmieni się :id w adresie
    combineLatest([this.route.paramMap, this.reload$])
      .pipe(
        switchMap(([params]) => {
          const id = params.get('id') ?? '';
          this.requestedId = id;
          this.location = null;
          this.error = null;
          this.isLoading = true;

          return this.weatherService.getLocationDetails(id).pipe(
            catchError((error: ApiError) => {
              this.error = error;
              this.isLoading = false;
              return EMPTY;
            })
          );
        }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(location => {
        this.location = location;
        this.isLoading = false;
      });
  }

  reload(): void {
    this.reload$.next();
  }
}
