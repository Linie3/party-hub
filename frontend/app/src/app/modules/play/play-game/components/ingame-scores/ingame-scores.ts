import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import {FromGameMessageType, GameWindowMode} from '../../services/game-window-mode';
import {GamePageState, GamePageMachine} from '../../services/game-page-machine';

@Component({
  selector: 'app-ingame-scores',
  imports: [],
  templateUrl: './ingame-scores.html',
  styleUrl: './ingame-scores.scss'
})
export class IngameScores {
  protected gameWindowMode = inject(GameWindowMode);
  protected gamePageStateMode = inject(GamePageMachine);


  @ViewChild('ingame_scores') ingameScores !: ElementRef;

  constructor() {
    const gameWindowMode = this.gameWindowMode;
    const gamePageStateMode = this.gamePageStateMode;


    gamePageStateMode.gamePageState.subscribe(value => {
      switch (value) {
        case GamePageState.Playing:
          this.clearStats()
      }
    })

    gameWindowMode.channelFromGame.subscribe(value => {
      if (value.type == FromGameMessageType.IngameScoresUpdate && gamePageStateMode.gamePageState.getValue() == GamePageState.Playing) {
        this.ingameScores.nativeElement.textContent =  'Scores: ' + (JSON.stringify(value.data))
      }
    })
  }

  clearStats() {

  }

}
