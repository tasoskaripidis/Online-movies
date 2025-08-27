import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FilterService {
  constructor() {}

  private filterOtherMovies = new BehaviorSubject<string>('');
  filter$ = this.filterOtherMovies.asObservable();

  private filterSpiderMovies = new BehaviorSubject<string>('');
  filtetSpider$ = this.filterOtherMovies.asObservable();

  setFilter(value: string) {
    this.filterOtherMovies.next(value);
    this.filterSpiderMovies.next(value);
  }
}
