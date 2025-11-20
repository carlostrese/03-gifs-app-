import type { GtphyRespons } from './../interfaces/gisphy.interfaces';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Gif } from '../interfaces/git.interfaces';
import { GifMapper } from '../mapper/gifs.mapper';

@Injectable({
  providedIn: 'root'
})
export class GirfsService {
  private http= inject(HttpClient);

  trendingGifs = signal<Gif[]>([]);
  trendingGifLoading = signal(false);

  constructor() {
    this.loadTrendingGifs();
  }

  loadTrendingGifs(){
    this.http.get<GtphyRespons>(`${environment.giphyUrl}/gifs/trending`,{
      params:{
          api_key: environment.giphyApiKey,
          limit: 20
        }
      }).subscribe((resp) =>{
        const gifs = GifMapper.mapGiphyItemsToGifArray(resp.data);
        this.trendingGifs.set(gifs);
        this.trendingGifLoading.set(false);
        console.log({gifs});
      });
  }
}
