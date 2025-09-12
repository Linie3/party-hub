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

  // Template variables
  protected readonly JSON = JSON;
  protected readonly Object = Object;
  protected readonly GamePageState = GamePageState;

  constructor(protected gamePageStateService : GamePageStateService, protected teamsService : TeamsService) {
  }

  // Debug button events
  submit(event : Event) {
    let newTeams = Object.assign({}, this.teamsService.getTeams())
    newTeams[0].score += 1
    this.teamsService.setTeams(newTeams)
  }

  selectValue : String = '';
  onSelectChange() {
    this.gamePageStateService.gamePageState.next(GamePageState[this.selectValue as keyof typeof GamePageState])
  };
}
