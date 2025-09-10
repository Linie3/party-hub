import {Component, effect, input, signal} from '@angular/core';
import {GamePlaceholder} from '../game-placeholder/game-placeholder';
import {GameWindow} from '../game-window/game-window';

@Component({
  selector: 'app-game-container',
  imports: [
    GamePlaceholder,
    GameWindow
  ],
  templateUrl: './game-container.html',
  styleUrl: './game-container.scss'
})
export class GameContainer {
  gameId = input('');

}
