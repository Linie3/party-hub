import {ChangeDetectionStrategy, Component, inject, input} from '@angular/core';
import {DomSanitizer, SafeResourceUrl} from '@angular/platform-browser';
import {GameWindowService, GameWindowState} from '../../../services/game-window.service';

@Component({
  selector: 'app-game-window',
  imports: [
  ],
  templateUrl: './game-window.html',
  styleUrl: './game-window.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GameWindow {
  private readonly baseUrl = 'http://127.0.0.1:9090/'
  private sanitizer = inject(DomSanitizer);

  constructor(gameWindowService : GameWindowService) {

    this.gameWindowService = gameWindowService
    gameWindowService.gameWindowState.subscribe(value => {
      switch (value.gameWindowState) {
        case GameWindowState.Unloaded:
          this.hidden = false
          break
        case GameWindowState.Load:
        case GameWindowState.Play:
        case GameWindowState.TestPlay:
          this.hidden = false
          break
      }
    })
  }

  gameWindowService : GameWindowService
  hidden = true;
  gameId = input.required();
  gameUrl() : string {
    return this.baseUrl + this.gameId();
  }
  safeGameUrl() : SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(this.gameUrl());
  }
}
