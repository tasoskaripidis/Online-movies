import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { SearchBarComponent } from '../search-bar/search-bar.component';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, SearchBarComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  constructor(private router: Router) {}
  openList: boolean = true;

  burgerBtn() {
    this.openList = false;
  }

  closeBtn() {
    this.openList = true;
  }

  closeList() {
    const list = document.querySelector('.listItems');
    list?.classList.add('hideList');
    this.openList = !this.openList;
  }
}
