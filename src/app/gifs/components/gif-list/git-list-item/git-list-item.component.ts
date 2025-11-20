import {  Component, input } from '@angular/core';

@Component({
  selector: 'app-git-list-item',
  imports: [],
  templateUrl: './git-list-item.component.html'
})
export class GitListItemComponent {

  imageUrl = input.required<string>();
}
