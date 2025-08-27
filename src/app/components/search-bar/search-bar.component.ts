import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FilterService } from '../../service/filter.service';

@Component({
  selector: 'app-search-bar',
  imports: [FormsModule],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.css',
})
export class SearchBarComponent {
  showStyles: boolean = false;
  constructor(private filter: FilterService) {}
  searchMovie(event: Event) {
    const input = event.target as HTMLInputElement | null;
    if (!input) return;
    this.filter.setFilter(input.value);
    if (input.value !== '') {
      this.showStyles = true;
    } else {
      this.showStyles = false;
    }
  }
}
