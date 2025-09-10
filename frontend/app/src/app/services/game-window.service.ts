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
  data ?: Object
}


@Injectable()
export class GameWindowService {

  gameWindowState = new BehaviorSubject<GameWindowStateSwitch>({
    gameWindowState: GameWindowState.Unloaded
  })

}
