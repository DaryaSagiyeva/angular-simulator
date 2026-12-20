import './training';
import { Component } from '@angular/core';
import { Color } from '../enums/Color';
import { Collection } from './collection';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  protected companyName: string = 'РумТибет';
  protected currentDate: Date = new Date();
  protected counter: number = 0;
  protected showDate: boolean = true;
  protected liveText: string = '';
  protected isLoading: boolean = true;
  protected location: string = '';
  protected tourDate: string = '';
  protected participants: string = '';
  protected benefits = [
    {
      title: 'Опытный гид',
      icon: '/offer-guide.svg',
      iconClass: 'guide-icon',
    },
    {
      title: 'Безопасный поход',
      icon: '/offer-safety.svg',
      iconClass: 'safety-icon',
    },
    {
      title: 'Лояльные цены',
      icon: '/offer-price.svg',
      iconClass: 'price-icon',
    },
  ];
  constructor() {
    console.log(this.isPrimaryColor(Color.Red));
    console.log(this.isPrimaryColor(Color.Yellow));

    this.saveLastVisit();
    this.saveVisitCount();
    setInterval(() => {
      this.currentDate = new Date();
    }, 1000);
    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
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

  private isPrimaryColor(color: Color): boolean {
    return color === Color.Red || color === Color.Green || color === Color.Blue;
  }

  private saveLastVisit(): void {
    const date = new Date().toISOString();
    localStorage.setItem('lastVisit', date);
  }

  private saveVisitCount(): void {
    const count = Number(localStorage.getItem('visitCount'));
    localStorage.setItem('visitCount', String(count + 1));
  }

  protected increment(): void {
    this.counter++;
  }

  protected decrement(): void {
    if (this.counter > 0) {
      this.counter--;
    }
  }

  protected toggleDisplay(): void {
    this.showDate = !this.showDate;
  }
}
