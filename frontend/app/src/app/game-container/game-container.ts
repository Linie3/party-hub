import {booleanAttribute, Component, inject, input, signal} from '@angular/core';
import {SafeHtml, SafeResourceUrl} from '@angular/platform-browser';
import {DomSanitizer} from '@angular/platform-browser';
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
  showGame = input(false);
}
