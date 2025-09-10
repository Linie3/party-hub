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
export class GamePlaceholderService {

  gamePlaceholderState = new BehaviorSubject<GamePlaceholderStateSwitch>({
    gamePlaceholderState: GamePlaceholderState.Hidden
  })

}
