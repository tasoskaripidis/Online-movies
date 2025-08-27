import { Component, OnInit } from '@angular/core';
import { NavDetailsComponent } from '../nav-details/nav-details.component';
import {
  ApiService,
  description,
  descriptionSpiderman,
  detailsMovies,
} from '../../service/api.service';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { FilterService } from '../../service/filter.service';

@Component({
  selector: 'app-movies-details',
  imports: [NavDetailsComponent, NgIf],
  templateUrl: './movies-details.component.html',
  styleUrl: './movies-details.component.css',
})
export class MoviesDetailsComponent implements OnInit {
  movie: description | null = null;
  movie2: descriptionSpiderman | null = null;
  currentType: detailsMovies | null = null;
  constructor(
    private apiService: ApiService,
    private route: Router,
    private filterApi: FilterService
  ) {}

  ngOnInit(): void {
    this.apiService.movieDetail$.subscribe((movie) => {
      this.movie = movie;
    });

    this.apiService.movieDetail2$.subscribe((movie) => {
      this.movie2 = movie;
      this.reload();
    });

    this.apiService.detailsType$.subscribe((type) => {
      this.currentType = type;
    });
  }

  // reload details and navigate to main
  reload() {
    if (!this.movie && !this.movie2) {
      this.route.navigateByUrl('');
    }
  }

  addToFavoritesBtn() {
    this.apiService.addToFavorites(this.movie);
    // clear the search input
    this.filterApi.setFilter('');
  }
  addToFavoritesSpidermanBtn() {
    this.apiService.addToFavorites2(this.movie2);

    // clear the search input
    this.filterApi.setFilter('');
  }
}
