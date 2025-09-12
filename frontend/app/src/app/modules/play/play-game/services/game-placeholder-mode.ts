import { Injectable } from '@angular/core';
import {BehaviorSubject} from 'rxjs';


export enum GamePlaceholderState {
  Hidden,
  Text,
}

export interface GamePlaceholderStateSwitch {
  gamePlaceholderState : GamePlaceholderState,
  data ?: GamePlaceholderStateSwitchData
}

export interface GamePlaceholderStateSwitchData {
  text : string
}


@Injectable()
export class GamePlaceholderMode {

  gamePlaceholderState = new BehaviorSubject<GamePlaceholderStateSwitch>({
    gamePlaceholderState: GamePlaceholderState.Hidden
  })

}
