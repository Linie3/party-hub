import {Injectable, signal} from '@angular/core';
import {BehaviorSubject} from 'rxjs';

export enum GameWindowState {
  Unloaded,
  Load,
  TestPlay,
  Play,
}

export interface GameWindowStateSwitch {
  gameWindowState : GameWindowState,
  data ?: GameWindowStateSwitchData
}

export interface GameWindowStateSwitchData {

}


@Injectable()
export class GameWindowService {

  gameWindowState = new BehaviorSubject<GameWindowStateSwitch>({
    gameWindowState: GameWindowState.Unloaded
  })

}
