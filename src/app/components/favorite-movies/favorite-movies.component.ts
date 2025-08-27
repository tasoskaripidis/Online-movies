import { Component, OnInit } from '@angular/core';
import { ApiService, description } from '../../service/api.service';
import { descriptionSpiderman } from '../../service/api.service';
import { NgFor } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-favorite-movies',
  imports: [NgFor],
  templateUrl: './favorite-movies.component.html',
  styleUrl: './favorite-movies.component.css',
})
export class FavoriteMoviesComponent implements OnInit {
  otherMovies: description[] = [];
  spiderMovies: descriptionSpiderman[] = [];

  constructor(private apiService: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.apiService.addFavoriteMovie$.subscribe((movie) => {
      this.otherMovies = movie;

      console.log(this.otherMovies);
    });

    this.apiService.addFavoriteMovies2$.subscribe((movie2) => {
      this.spiderMovies = movie2;
      console.log(this.spiderMovies);
    });
  }

  removeMovie(index: number) {
    this.otherMovies.splice(index, 1);
  }

  removeSpiderMovies(index: number) {
    this.spiderMovies.splice(index, 1);
  }

  closeBtn() {
    this.router.navigateByUrl('');
  }
}
