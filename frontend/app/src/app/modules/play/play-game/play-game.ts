import {Component, inject} from '@angular/core';
import {GameContainer} from "./components/game-container/game-container";
import {TeamsStorage} from '../services/teams-storage';
import {GamePageState, GamePageMachine} from './services/game-page-machine';
import {GameWindowMode} from './services/game-window-mode';
import {GamePlaceholderMode} from './services/game-placeholder-mode';
import {FormsModule} from '@angular/forms';
import {TeamSetup} from './components/team-setup/team-setup';
import {IngameScores} from './components/ingame-scores/ingame-scores';
import {OverallScores} from './components/overall-scores/overall-scores';
import {InputDevicesStorage} from '../services/input-devices-storage';
import {MatSlideToggle} from '@angular/material/slide-toggle';

export enum State {

}

@Component({
  selector: 'app-play-game',
  imports: [
    GameContainer,
    FormsModule,
    TeamSetup,
    IngameScores,
    OverallScores,
    MatSlideToggle
  ],
  templateUrl: './play-game.html',
  styleUrl: './play-game.scss',
  providers: [
    GamePageMachine,
    GamePlaceholderMode,
    GameWindowMode,
    TeamsStorage,
    InputDevicesStorage
  ]
})
export class PlayGame {
  // Services
  protected gamePageStateService = inject(GamePageMachine);
  protected teamsService = inject(TeamsStorage);

  // Template variables
  protected readonly JSON = JSON;
  protected readonly Object = Object;
  protected readonly GamePageState = GamePageState;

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
