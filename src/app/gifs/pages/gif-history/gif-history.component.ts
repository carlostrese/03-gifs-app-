import {  Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { GirfsService } from '../../services/girfs.service';
import { GifListComponent } from "../../components/gif-list/gif-list.component";


@Component({
  selector: 'app-gif-history',
  imports: [GifListComponent],
  templateUrl: './gif-history.component.html'
})
export default class GifHistoryComponent {

  gifService = inject(GirfsService);
  query = toSignal(
    inject(ActivatedRoute).params.pipe(map(params => params['query']))
  );

  gifsyKey= computed( ()=>  this.gifService.getHistoryGifs(this.query()));

}



