import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ApiError } from '../weather.service';

@Component({
  selector: 'app-http-error',
  imports: [MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './http-error.component.html',
  styleUrl: './http-error.component.css'
})
export class HttpErrorComponent {
  @Input({ required: true }) error!: ApiError;
  @Input() isAltStyle = false;
  @Output() retry = new EventEmitter<void>();
}
