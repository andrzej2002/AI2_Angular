import { Component, Input, OnInit } from '@angular/core';
import { RandomService } from '../random.service';

@Component({
  selector: 'app-random',
  imports: [],
  templateUrl: './random.component.html',
  styleUrl: './random.component.css'
})
export class RandomComponent implements OnInit {
  @Input() max: number = 10;
  currentNumber: number = 0;

  constructor(private randomService: RandomService) {}

  ngOnInit(): void {
    this.generateNumber();
  }

  generateNumber(): void {
    this.currentNumber = this.randomService.getRandom(this.max);
  }

  isLow(): boolean {
    return this.currentNumber <= 0.5 * this.max;
  }
}
