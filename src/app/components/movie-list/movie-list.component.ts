import { Component } from '@angular/core';
import { MovieCardComponent } from '../movie-card/movie-card.component';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';

@Component({
  selector: 'app-movie-list',
  imports: [MovieCardComponent, RouterOutlet, NavbarComponent],
  templateUrl: './movie-list.component.html',
  styleUrl: './movie-list.component.css',
})
export class MovieListComponent {}
