import { Component, inject, signal } from '@angular/core';
import { GifListComponent } from "../../components/gif-list/gif-list.component";
import { GirfsService } from '../../services/girfs.service';
import { Gif } from '../../interfaces/git.interfaces';

@Component({
  selector: 'app-search-page',
  imports: [GifListComponent],
  templateUrl: './search-page.component.html'

})
export default class SearchPageComponent {

  GirfsService = inject(GirfsService);
  gifs = signal<Gif[]>([]);

  onSearch(query: string): void {
    this.GirfsService.searchGifs(query).subscribe( resp=>{
      this.gifs.set(resp);
    });
  }
}
