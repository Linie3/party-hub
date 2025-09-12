import {Component, ElementRef, ViewChild} from '@angular/core';
import {FromGameMessageType, GameWindowService} from '../../../services/game-window.service';
import {GamePageState, GamePageStateService} from '../../../services/game-page-state.service';

@Component({
  selector: 'app-ingame-scores',
  imports: [],
  templateUrl: './ingame-scores.html',
  styleUrl: './ingame-scores.scss'
})
export class IngameScores {

  gameWindowService : GameWindowService
  gamePageStateService : GamePageStateService
  @ViewChild('ingame_scores') ingameScores !: ElementRef;

  constructor(gameWindowService : GameWindowService, gamePageStateService : GamePageStateService) {
    this.gameWindowService = gameWindowService
    this.gamePageStateService = gamePageStateService

    gamePageStateService.gamePageState.subscribe(value => {
      switch (value) {
        case GamePageState.Playing:
          this.clearStats()
      }
    })

    console.log('Initiating!')
    gameWindowService.channelFromGame.subscribe(value => {
      console.log('Using: ' + JSON.stringify(value))
      if (value.type == FromGameMessageType.IngameScoresUpdate && gamePageStateService.gamePageState.getValue() == GamePageState.Playing) {
        this.ingameScores.nativeElement.textContent =  'Scores: ' + (JSON.stringify(value.data))
      }
    })
  }

  clearStats() {

  }

}
