import {  Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GifsSideMenuComponent } from "../../components/gifs-side-menu/gifs-side-menu.component";

@Component({
  selector: 'app-dashboar-page',
  imports: [RouterOutlet, GifsSideMenuComponent],
  templateUrl: './dashboar-page.component.html',

})
export default class DashboarPageComponent { }
