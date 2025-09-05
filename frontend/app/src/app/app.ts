import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {GameContainer} from './game-container/game-container';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, GameContainer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('app');
}
