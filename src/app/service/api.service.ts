import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
// get other movies inteface
export interface description {
  movie: string;
  year: boolean;
  release_date: string;
  director: string;
  movie_duration: string;
  poster: string;
}

// get spiderman interface

export interface descriptionSpiderman {
  '#TITLE': string;
  '#YEAR': number;
  '#IMDB_ID': string;
  '#RANK': number;
  '#ACTORS': string;
  '#AKA': string;
  '#IMDB_URL': string;
  '#IMG_POSTER': string;
}

export interface detailsMovies {
  type: 'spiderman' | 'other' | '';
}

export interface SpiderMoviesResponse {
  ok: boolean;
  description: descriptionSpiderman[];
  error_code: number;
}

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(private http: HttpClient) {}

  // otherMovies api
  url = 'https://whoa.onrender.com/whoas/random?results=5';

  urlSpiderman = 'https://imdb.iamidiotareyoutoo.com/search?q=Spiderman';

  getOtherMovies(): Observable<description[]> {
    return this.http.get<description[]>(this.url);
  }

  getSpiderMovies(): Observable<descriptionSpiderman[]> {
    return this.http
      .get<SpiderMoviesResponse>(this.urlSpiderman)
      .pipe(map((res: SpiderMoviesResponse) => res.description));
  }

  // send details
  private details = new BehaviorSubject<description | null>(null);
  movieDetail$ = this.details.asObservable();

  private details2 = new BehaviorSubject<descriptionSpiderman | null>(null);
  movieDetail2$ = this.details2.asObservable();

  // create one detail from the 2 api
  private detailsType = new BehaviorSubject<detailsMovies>({ type: 'other' });
  detailsType$ = this.detailsType.asObservable();

  // add to favorite
  private favoriteMovie = new BehaviorSubject<description[]>([]);
  addFavoriteMovie$ = this.favoriteMovie.asObservable();

  private favoriteMovie2 = new BehaviorSubject<descriptionSpiderman[]>([]);
  addFavoriteMovies2$ = this.favoriteMovie2.asObservable();

  // add movies to favorite component

  addToFavorites(movies: description | null) {
    if (movies) {
      const currentMovie = this.favoriteMovie.getValue();
      const existMovie = currentMovie.some((item) => {
        return item.movie === movies.movie;
      });
      if (existMovie) {
        console.log('this movie is already in favListe');
      } else {
        this.favoriteMovie.next([...currentMovie, movies]);
      }
    }
  }

  addToFavorites2(movies: descriptionSpiderman | null) {
    if (movies) {
      const currentMovie = this.favoriteMovie2.getValue();
      const existMovie = currentMovie.some((item) => {
        return item['#TITLE'] === movies['#TITLE'];
      });
      if (existMovie) {
        console.log('this movie is already in favListe');
      } else {
        this.favoriteMovie2.next([...currentMovie, movies]);
      }
    }
  }

  setType(type: 'spiderman' | 'other') {
    this.detailsType.next({ type });
  }

  sendDetails(value: description) {
    this.details.next(value);
  }

  sendDetails2(value: descriptionSpiderman) {
    this.details2.next(value);
  }
}
