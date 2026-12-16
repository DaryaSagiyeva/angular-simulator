import './training';
import { Component } from '@angular/core';
import { Color } from '../enums/Color';
import { Collection } from './collection';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  companyName: string = 'РумТибет';

  constructor() {
    console.log(this.isPrimaryColor(Color.Red));
    console.log(this.isPrimaryColor(Color.Yellow));

    this.saveLastVisit();
    this.saveVisitCount();

    const numbers = new Collection<number>([10, 20, 30]);
    const colors = new Collection<string>(['red', 'green', 'blue']);

    console.log(numbers.getAll());
    console.log(colors.getAll());

    console.log(numbers.getItem(1));
    console.log(colors.getItem(2));

    numbers.removeItem(1);
    colors.removeItem(0);

    console.log(numbers.getAll());
    console.log(colors.getAll());

    numbers.replaceItem(0, 100);
    colors.replaceItem(1, 'yellow');

    console.log(numbers.getAll());
    console.log(colors.getAll());

    numbers.clear();
    colors.clear();

    console.log(numbers.getAll());
    console.log(colors.getAll());
  }

  isPrimaryColor(color: Color): boolean {
    return color === Color.Red || color === Color.Green || color === Color.Blue;
  }

  saveLastVisit(): void {
    const date = new Date().toISOString();
    localStorage.setItem('lastVisit', date);
  }

  saveVisitCount(): void {
    const count = Number(localStorage.getItem('visitCount'));
    localStorage.setItem('visitCount', String(count + 1));
  }
}
