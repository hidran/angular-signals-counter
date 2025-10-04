import {Component} from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css'
})
export class Counter {
  count = 0;


  decrement(): void {
    if (this.count > 0) {
      this.count--;
    }

  }

  reset(): void {
    this.count = 0;
  }

  increment(): void {
    this.count++;
  }

  isNumberOdd(): boolean {
    return this.count % 2 !== 0;
  }
}
