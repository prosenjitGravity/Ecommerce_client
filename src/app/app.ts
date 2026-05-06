import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RouteLoaderComponent } from './components/route-loader/route-loader.component';
import { RouteLoadingService } from './services/route-loading.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouteLoaderComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Eagerly inject so router events are wired up from app start
  constructor(private _routeLoader: RouteLoadingService) {}
}
