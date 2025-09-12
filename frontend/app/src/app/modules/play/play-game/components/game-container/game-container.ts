import { Component, effect, input, signal, inject } from '@angular/core';
import {GamePlaceholder} from '../game-placeholder/game-placeholder';
import {GameWindow} from '../game-window/game-window';
import {GamePlaceholderMode, GamePlaceholderState} from '../../services/game-placeholder-mode';
import {GameWindowMode, GameWindowState} from '../../services/game-window-mode';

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
  protected gamePlaceholderMode = inject(GamePlaceholderMode);
  protected gameWindowMode = inject(GameWindowMode);

  gameId = input('');
  gameHidden = true;
  placeholderHidden = true;

  constructor() {
    const gamePlaceholderService = this.gamePlaceholderMode;
    const gameWindowService = this.gameWindowMode;


    gamePlaceholderService.gamePlaceholderState.subscribe(value => {
      switch (value.gamePlaceholderState) {
        case GamePlaceholderState.Hidden:
          this.placeholderHidden = true
          break
        case GamePlaceholderState.Text:
          this.placeholderHidden = false
          break
      }
    })

    gameWindowService.gameWindowState.subscribe(value => {
      switch (value.gameWindowState) {
        case GameWindowState.Unloaded:
          this.gameHidden = true
          break
        case GameWindowState.Load:
        case GameWindowState.Play:
        case GameWindowState.Test:
          this.gameHidden = false
          break
      }
    })

  }

}
