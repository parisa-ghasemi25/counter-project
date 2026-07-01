import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {

  count: number = 0;

  counter(type: string) {

    type === 'positive' ? this.count++ : this.count--;

  }


}
