import { GiphyItem } from "../interfaces/gisphy.interfaces";
import { Gif } from "../interfaces/git.interfaces";

export class GifMapper{
  static mappingGiphyItemToGif(item: GiphyItem): Gif {
    return {
      id: item.id,
      title: item.title,
      url: item.images.original.url
    }
  }

  static mapGiphyItemsToGifArray(item: GiphyItem[]): Gif[]{
    return item.map(this.mappingGiphyItemToGif);
  }
}
