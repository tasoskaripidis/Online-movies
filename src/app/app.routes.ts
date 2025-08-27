import { Routes } from '@angular/router';
import { MovieListComponent } from './components/movie-list/movie-list.component';
import { MoviesDetailsComponent } from './components/movies-details/movies-details.component';
import { FavoriteMoviesComponent } from './components/favorite-movies/favorite-movies.component';

export const routes: Routes = [
  {
    path: '',
    component: MovieListComponent,
  },
  {
    path: 'favorite',
    component: FavoriteMoviesComponent,
  },
  {
    path: 'details',
    component: MoviesDetailsComponent,
  },
];
