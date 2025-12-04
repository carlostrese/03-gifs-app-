import type { GtphyRespons } from './../interfaces/gisphy.interfaces';
import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Gif } from '../interfaces/git.interfaces';
import { GifMapper } from '../mapper/gifs.mapper';
import { map, Observable, single, tap } from 'rxjs';

const GIF_KEY = 'gifs'
const loadFromLocalStorage =()=>{
  const gifsLocalStorage = localStorage.getItem(GIF_KEY) ?? '{}' ;
  const gifs = JSON.parse(gifsLocalStorage);
  return gifs;
}



@Injectable({
  providedIn: 'root'
})
export class GirfsService {
  private http= inject(HttpClient);

  trendingGifs = signal<Gif[]>([]);
  trendingGifLoading = signal(false);
  private trendingPage =  signal(0);

  trendingGifGroup  = computed<Gif[][]>(()=>{
    const groups =[];
    for(let i=0; i < this.trendingGifs().length; i+=3 ){
      groups.push(this.trendingGifs().slice(i, i+3));
    }

    return groups;

  })
  searchHistory = signal<Record<string,Gif[]>>(loadFromLocalStorage());
  searchHistoryKeys = computed(()=> Object.keys(this.searchHistory()));



  constructor() {
    this.loadTrendingGifs();
  }
  saveToLocalStorage = effect(()=>{
    const historyString = JSON.stringify(this.searchHistory());
    localStorage.setItem('gifs',historyString);
  })
  loadTrendingGifs(){
    if(this.trendingGifLoading())return;

    this.trendingGifLoading.set(true);

    this.http.get<GtphyRespons>(`${environment.giphyUrl}/gifs/trending`,{
      params:{
          api_key: environment.giphyApiKey,
          limit: 20,
          offset: this.trendingPage() * 20,
        }
      }).subscribe((resp) =>{
        const gifs = GifMapper.mapGiphyItemsToGifArray(resp.data);
        this.trendingGifs.update(currentGifs =>[...currentGifs,...gifs]);
        this.trendingPage.update( (current) => current +1);
        this.trendingGifLoading.set(false);

      });
  }

  searchGifs(query: string): Observable<Gif[]>{
    return this.http.get<GtphyRespons>(`${environment.giphyUrl}/gifs/search`,{
      params:{
          api_key: environment.giphyApiKey,
          q: query,
          limit: 20
        }
    }).pipe(
      map( ({data}) => data ),
      map((items) => GifMapper.mapGiphyItemsToGifArray(items)),
      //historial
      tap( item =>{
        this.searchHistory.update( history => ({
          ...history,
          [query.toLowerCase()]: item,
        }))
      })
    );

    // .subscribe((resp) =>{
    //   const gifs = GifMapper.mapGiphyItemsToGifArray(resp.data);
    //   console.log({gifs});
    // })
  }

  getHistoryGifs(query: string): Gif[]{
    return this.searchHistory()[query] ?? [];
  }


}
