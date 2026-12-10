import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list',
  imports: [FormsModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class ListComponent {
  items: string[] = [];
  newItem: string = '';

  addItem(): void {
    const trimmed = this.newItem.trim();
    if (trimmed) {
      this.items.push(trimmed);
      this.newItem = '';
    }
  }

  removeItem(index: number): void {
    this.items.splice(index, 1);
  }
}
