import {Injectable} from '@angular/core';
import {BehaviorSubject, combineLatest} from 'rxjs';
import {GamePlaceholderService, GamePlaceholderState} from './game-placeholder.service';
import {GameWindowService, GameWindowState} from './game-window.service';

export enum GamePageState {
  BeforePlaying,
  Playing,
  Finished
}

enum PlayTypeState {
  Test,
  Play
}

enum PreparationState {
  Preparing,
  Ready
}


@Injectable()
export class GamePageStateService {

  gamePageState = new BehaviorSubject<GamePageState>(GamePageState.BeforePlaying)

  // Play or Test the game
  playTypeState = new BehaviorSubject<PlayTypeState>(PlayTypeState.Play)

  // Requirement to start a game are met
  preparationState = new BehaviorSubject<PreparationState>(PreparationState.Preparing)

  private gameWindowService : GameWindowService
  private gamePlaceholderService : GamePlaceholderService

  constructor(gameWindowService : GameWindowService, gamePlaceholderService : GamePlaceholderService) {
    this.gameWindowService = gameWindowService
    this.gamePlaceholderService = gamePlaceholderService

    // Check Transition to playing
    combineLatest([this.gamePageState, this.preparationState]).subscribe(
      ([latestGamePageState, latestPreparationState]) => {
        if (
          latestGamePageState == GamePageState.BeforePlaying &&
          latestPreparationState == PreparationState.Ready
        ) {
          this.gamePageState.next(GamePageState.Playing)
        }
      }
    );

    // Handle Game Page transitions
    this.gamePageState.subscribe(value => {
      console.log('GamePageState changed!')
      switch (value) {
        case GamePageState.BeforePlaying:
          this.preparationState.next(PreparationState.Preparing)
          gameWindowService.gameWindowState.next({
            gameWindowState: GameWindowState.Unloaded
          })
          gamePlaceholderService.gamePlaceholderState.next({
            gamePlaceholderState: GamePlaceholderState.Text,
            data: {
              text: 'LOADING maybe'
            }
          })
          break
        case GamePageState.Playing:
          gameWindowService.gameWindowState.next({
            gameWindowState: this.playTypeState.value == PlayTypeState.Test ? GameWindowState.TestPlay : GameWindowState.Play,
            data: this.playTypeState.value == PlayTypeState.Test ? {} : {}
          })
          gamePlaceholderService.gamePlaceholderState.next({
            gamePlaceholderState: GamePlaceholderState.Hidden
          })
          break
        case GamePageState.Finished:
          gameWindowService.gameWindowState.next({
            gameWindowState: GameWindowState.Unloaded
          })
          gamePlaceholderService.gamePlaceholderState.next({
            gamePlaceholderState: GamePlaceholderState.Text,
            data: {
              text: 'Finished!'
            }
          })
          break
      }
    })
  }

}
