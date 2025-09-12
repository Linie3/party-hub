import { Component, inject } from '@angular/core';
import {GamePlaceholderMode, GamePlaceholderState} from '../../services/game-placeholder-mode';

@Component({
  selector: 'app-game-placeholder',
  imports: [],
  templateUrl: './game-placeholder.html',
  styleUrl: './game-placeholder.scss'
})
export class GamePlaceholder {
  protected gamePlaceholderMode = inject(GamePlaceholderMode);


  constructor() {
    const gamePlaceholderMode = this.gamePlaceholderMode;

    gamePlaceholderMode.gamePlaceholderState.subscribe(value => {
      switch (value.gamePlaceholderState) {
        case GamePlaceholderState.Hidden:
          break
        case GamePlaceholderState.Text:
          this.text = value.data!.text
          break
      }
    })
  }

  text = 'w4zw4z'
}
