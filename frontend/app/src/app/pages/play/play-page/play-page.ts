import {Component, ElementRef, inject, signal, ViewChild} from '@angular/core';
import {GameContainer} from "../game-container/game-container";
import {TeamsService} from '../../../services/teams.service';
import {GamePageState, GamePageStateService} from '../../../services/game-page-state.service';
import {GameWindowService} from '../../../services/game-window.service';
import {GamePlaceholderService} from '../../../services/game-placeholder.service';
import {FormsModule} from '@angular/forms';
import {TeamSetup} from '../team-setup/team-setup';
import {IngameScores} from '../ingame-scores/ingame-scores';
import {OverallScores} from '../overall-scores/overall-scores';

export enum State {

}

@Component({
  selector: 'app-play-page',
  imports: [
    GameContainer,
    FormsModule,
    TeamSetup,
    IngameScores,
    OverallScores
  ],
  templateUrl: './play-page.html',
  styleUrl: './play-page.scss',
  providers: [
    GamePageStateService,
    GamePlaceholderService,
    GameWindowService
  ]
})
export class PlayPage {
  teamTracker = inject(TeamsService)
  submit(event : Event) {
    let newTeams = Object.assign({}, this.teamTracker.getTeams())
    newTeams[0].score += 1
    this.teamTracker.setTeams(newTeams)
  }

  gamePageStateService : GamePageStateService

  constructor(gamePageStateService : GamePageStateService) {
    this.gamePageStateService = gamePageStateService
  }

  // Debug Options

  protected readonly JSON = JSON;
  protected readonly Object = Object;
  protected readonly GamePageStateService = GamePageStateService;
  protected readonly GamePageState = GamePageState;
  selectValue : String = '';
  onSelectChange() {
    this.gamePageStateService.gamePageState.next(GamePageState[this.selectValue as keyof typeof GamePageState])
  };
}
