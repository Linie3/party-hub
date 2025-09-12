import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {GameContainer} from './modules/play/play-game/components/game-container/game-container';
import {PlayGame} from './modules/play/play-game/play-game';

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
