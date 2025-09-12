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

  @ViewChild('ingame_scores') ingameScores !: ElementRef;

  constructor(protected gameWindowService : GameWindowService, protected gamePageStateService : GamePageStateService) {

    gamePageStateService.gamePageState.subscribe(value => {
      switch (value) {
        case GamePageState.Playing:
          this.clearStats()
      }
    })

    gameWindowService.channelFromGame.subscribe(value => {
      if (value.type == FromGameMessageType.IngameScoresUpdate && gamePageStateService.gamePageState.getValue() == GamePageState.Playing) {
        this.ingameScores.nativeElement.textContent =  'Scores: ' + (JSON.stringify(value.data))
      }
    })
  }

  clearStats() {

  }

}
