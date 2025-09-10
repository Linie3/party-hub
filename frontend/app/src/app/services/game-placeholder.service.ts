import { Injectable } from '@angular/core';
import {BehaviorSubject} from 'rxjs';


export enum GamePlaceholderState {
  Hidden,
  Text,
}

export interface GamePlaceholderStateSwitch {
  gamePlaceholderState : GamePlaceholderState,
  data ?: Object
}


@Injectable()
export class GamePlaceholderService {

  gamePlaceholderState = new BehaviorSubject<GamePlaceholderStateSwitch>({
    gamePlaceholderState: GamePlaceholderState.Hidden
  })

}
