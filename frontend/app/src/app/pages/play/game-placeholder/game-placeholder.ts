import {Component} from '@angular/core';
import {GamePlaceholderService, GamePlaceholderState} from '../../../services/game-placeholder.service';

@Component({
  selector: 'app-game-placeholder',
  imports: [],
  templateUrl: './game-placeholder.html',
  styleUrl: './game-placeholder.scss'
})
export class GamePlaceholder {

  constructor(gamePlaceholderService : GamePlaceholderService) {

    this.gamePlaceholderService = gamePlaceholderService
    gamePlaceholderService.gamePlaceholderState.subscribe(value => {
      switch (value.gamePlaceholderState) {
        case GamePlaceholderState.Hidden:
          this.hidden = false
          break
        case GamePlaceholderState.Text:
          this.hidden = false
          break
      }
    })
  }

  gamePlaceholderService : GamePlaceholderService
  hidden = true;
}
