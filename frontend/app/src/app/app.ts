import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {GameContainer} from './pages/play/game-container/game-container';
import {PlayPage} from './pages/play/play-page/play-page';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  constructor() {

  }
  protected readonly title = signal('app');
}
