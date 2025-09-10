import {Component, effect, input, signal} from '@angular/core';
import {GamePlaceholder} from '../game-placeholder/game-placeholder';
import {GameWindow} from '../game-window/game-window';
import {GamePlaceholderService, GamePlaceholderState} from '../../../services/game-placeholder.service';
import {GameWindowService, GameWindowState} from '../../../services/game-window.service';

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
  gameHidden: any;
  placeholderHidden: any;

  constructor(gamePlaceholderService : GamePlaceholderService, gameWindowService : GameWindowService) {

    this.gamePlaceholderService = gamePlaceholderService
    this.gameWindowService = gameWindowService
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
        case GameWindowState.TestPlay:
          this.gameHidden = false
          break
      }
    })

  }

  gameWindowService : GameWindowService
  gamePlaceholderService : GamePlaceholderService

}
