import {Component, ElementRef, inject, signal, ViewChild} from '@angular/core';
import {GameContainer} from "../game-container/game-container";
import {Teams} from '../../../services/teams';
import {GamePageStateService} from '../../../services/game-page-state.service';
import {GameWindowService} from '../../../services/game-window.service';
import {GamePlaceholderService} from '../../../services/game-placeholder.service';

export enum State {

}

@Component({
  selector: 'app-play-page',
    imports: [
        GameContainer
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
  teamTracker = inject(Teams)
  submit(event : Event) {
    let newTeams = Object.assign({}, this.teamTracker.getTeams())
    newTeams[0].score += 1
    this.teamTracker.setTeams(newTeams)
  }

  constructor() {

  }

  // Debug Options

  protected readonly JSON = JSON;
  protected readonly Object = Object;
}
