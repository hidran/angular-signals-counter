import {Component, computed, effect, signal} from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css'
})
export class Counter {
  count = signal<number>(0);
  isOddNumber = computed(() => this.count() % 2 !== 0);
  countValue = 0;

  constructor() {
    effect(() => {
      const count = this.count();
      console.log('Count ', count);
      //localStorage.setItem('counter', JSON.stringify(count));
    });
  }

  decrement(): void {

    if (this.count() > 0) {
      this.count.update(value => value - 1);
    }

  }

  reset(): void {
    this.count.set(0);
  }

  increment(): void {
    this.count.update(value => value + 1);
  }

  readCount() {
    this.countValue = this.count();
  }
}
