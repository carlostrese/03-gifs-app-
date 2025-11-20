import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { GitListItemComponent } from "./git-list-item/git-list-item.component";
import { Gif } from '../../interfaces/git.interfaces';

@Component({
  selector: 'app-gif-list',
  imports: [GitListItemComponent],
  templateUrl: './gif-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GifListComponent {

  gifs = input.required<Gif[]>();
 }
