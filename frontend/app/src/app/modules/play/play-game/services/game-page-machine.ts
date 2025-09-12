import { Injectable, inject } from '@angular/core';
import {BehaviorSubject, combineLatest} from 'rxjs';
import {GamePlaceholderMode, GamePlaceholderState} from './game-placeholder-mode';
import {GameWindowMode, GameWindowState} from './game-window-mode';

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
export class GamePageMachine {

  gamePageState = new BehaviorSubject<GamePageState>(GamePageState.BeforePlaying)

  // Play or Test the game
  playTypeState = new BehaviorSubject<PlayTypeState>(PlayTypeState.Play)

  // Requirement to start a game are met
  preparationState = new BehaviorSubject<PreparationState>(PreparationState.Preparing)

  private gameWindowService : GameWindowMode
  private gamePlaceholderService : GamePlaceholderMode

  constructor() {
    const gameWindowService = inject(GameWindowMode);
    const gamePlaceholderService = inject(GamePlaceholderMode);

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
            gameWindowState: this.playTypeState.value == PlayTypeState.Test ? GameWindowState.Test : GameWindowState.Play,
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
