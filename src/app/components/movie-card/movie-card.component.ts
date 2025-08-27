import { Component, OnInit } from '@angular/core';
import { ApiService, descriptionSpiderman } from '../../service/api.service';
import { description } from '../../service/api.service';
import { NgFor, NgIf } from '@angular/common';
import { FilterService } from '../../service/filter.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-movie-card',
  imports: [NgFor, NgIf],
  templateUrl: './movie-card.component.html',
  styleUrl: './movie-card.component.css',
})
export class MovieCardComponent implements OnInit {
  otherMoviesList: description[] = [];
  spiderMoviesList: descriptionSpiderman[] = [];
  activeMessage: boolean = false;
  showAllmovies = true;
  showOther = false;
  showSpider = false;
  filterSearch: string = '';

  constructor(
    private apiService: ApiService,
    private filterApi: FilterService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // subscribe movies from api
    this.apiService.getOtherMovies().subscribe((movies) => {
      this.otherMoviesList = movies;
      console.log(this.otherMoviesList);
    });

    this.apiService.getSpiderMovies().subscribe((spiderMovies) => {
      this.spiderMoviesList = spiderMovies;
      console.log(this.spiderMoviesList);
    });

    // subscribe filter search

    this.filterApi.filter$.subscribe((value) => {
      this.filterSearch = value;
      setTimeout(() => {
        this.activeMessage = true;
      }, 1000);
    });

    this.filterApi.filterSpider$.subscribe((value) => {
      this.filterSearch = value;
      setTimeout(() => {
        this.activeMessage = true;
      }, 1000);
    });
  }

  // getter for search

  get filteredOtherMovies(): description[] {
    return this.otherMoviesList.filter((item) =>
      item.movie.toLowerCase().includes(this.filterSearch.toLowerCase() || '')
    );
  }

  get filteredSpiderMovies(): descriptionSpiderman[] {
    return this.spiderMoviesList.filter((item) => {
      return item['#TITLE']
        .toLowerCase()
        .includes(this.filterSearch.toLowerCase() || '');
    });
  }

  // show in ul the categories
  otherMovies() {
    this.showAllmovies = false;
    this.showOther = true;
    this.showSpider = false;
  }

  spiderMovies() {
    this.showSpider = true;
    this.showAllmovies = false;
    this.showOther = false;
  }

  allMovies() {
    this.showAllmovies = true;
    this.showOther = false;
    this.showSpider = false;
  }

  detailsOtherMovies(movie: description) {
    this.router.navigateByUrl('details');
    this.apiService.sendDetails(movie);
    this.apiService.setType('other');
  }

  detailsSpaiderMovies(movie: descriptionSpiderman) {
    this.router.navigateByUrl('details');
    this.apiService.sendDetails2(movie);
    this.apiService.setType('spiderman');
  }
}
