import { Injectable, signal, inject } from '@angular/core';
import {BehaviorSubject, Subject} from 'rxjs';
import {TeamsStorage} from '../../services/teams-storage';

export enum GameWindowState {
  Unloaded,
  Load,
  Test,
  Play,
}

export enum ToGameMessageType {
  Play
}

export enum FromGameMessageType {
  Ready,
  IngameScoresUpdate,
  FinalScores
}

export interface GameWindowStateSwitch {
  gameWindowState : GameWindowState,
  data ?: GameWindowStateSwitchData
}

export interface GameWindowStateSwitchData {

}


export interface ToGameMessageObject {
  type : ToGameMessageType,
  data : Object
}

export interface FromGameMessageObject {
  type : FromGameMessageType,
  data : Object
}

@Injectable()
export class GameWindowMode {

  teamsService : TeamsStorage

  constructor() {
    const teamsService = inject(TeamsStorage);

    this.teamsService = teamsService

    this.gameWindowState = new BehaviorSubject<GameWindowStateSwitch>({
      gameWindowState: GameWindowState.Unloaded
    })

    this.gameWindowState.subscribe(value => {
      switch (value.gameWindowState) {
        case GameWindowState.Play:
        case GameWindowState.Test:
          this.channelToGame.next({
            type: ToGameMessageType.Play,
            data: {
              test: value.gameWindowState == GameWindowState.Test,
              config: {
                teams: this.teamsService.getTeams()
              }
            }
          })
      }
    })
  }

  gameWindowState : BehaviorSubject<GameWindowStateSwitch>

  channelToGame = new Subject<ToGameMessageObject>()
  channelFromGame = new Subject<FromGameMessageObject>()

}
