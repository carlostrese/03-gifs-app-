import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { GirfsService } from 'src/app/gifs/services/girfs.service';


interface MenuOption {
  label: string;
  sublabel: string;
  route: string;
  icon: string;
}



@Component({
  selector: 'app-gifs-side-menu-options',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './gifs-side-menu-options.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GifsSideMenuOptionsComponent {

  girfsService = inject(GirfsService);
  menuOptions: MenuOption[] = [
    {
      label: 'Trending',
      icon: 'fa-solid fa-chart-line',
      sublabel: 'Gifs populares',
      route: '/dashboard/trending'
    },
    {
      label: 'Buscador',
      icon: 'fa-solid fa-magnifying-glass',
      sublabel: 'Buscar Gifs ',
      route: '/dashboard/search'
    }
  ]



}
