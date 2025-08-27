import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, map, Observable } from 'rxjs';

export interface descriptionSpaider {
  '#TITLE': string;
  '#YEAR': number;
  '#RANK': number;
  '#ACTORS': string;
  '#AKA': string;
  '#IMDB_URL': string;
  '#IMG_POSTER': string;
}
export interface DescriptionSpiderClean {
  title: string;
  year: number;
  rank: number;
  actors: string;
  aka: string;
  imdb_url: string;
  img_poster: string;
}
export interface spider {
  ok: boolean;
  description: descriptionSpaider[];
}

export interface DetailsApi {
  type: 'others' | 'spiderman';
}

@Injectable({
  providedIn: 'root',
})
export class SpidermanApiService {
  constructor(private http: HttpClient) {}

  //  get details of the movie

  private details = new BehaviorSubject<DescriptionSpiderClean | null>(null);
  getDetails$ = this.details.asObservable();

  showDetails(value: DescriptionSpiderClean) {
    this.details.next(value);
  }

  //  show one api in details
  private showApiInDetails2 = new BehaviorSubject<DetailsApi | null>(null);
  showApi$ = this.showApiInDetails2.asObservable();

  showApiDetails2(value: DetailsApi) {
    this.showApiInDetails2.next(value);
  }

  // get api
  url = 'https://imdb.iamidiotareyoutoo.com/search?q=Spiderman';
  getSpiderMovies(): Observable<DescriptionSpiderClean[]> {
    return this.http.get<spider>(this.url).pipe(
      map((res) =>
        res.description.map((item) => ({
          title: item['#TITLE'],
          year: item['#YEAR'],
          rank: item['#RANK'],
          actors: item['#ACTORS'],
          aka: item['#AKA'],
          imdb_url: item['#IMDB_URL'],
          img_poster: item['#IMG_POSTER'],
        }))
      )
    );
  }
}
