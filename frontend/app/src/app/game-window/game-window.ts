import {Component, inject, input} from '@angular/core';
import {DomSanitizer, SafeResourceUrl} from '@angular/platform-browser';

@Component({
  selector: 'app-game-window',
  imports: [],
  templateUrl: './game-window.html',
  styleUrl: './game-window.scss'
})
export class GameWindow {
  private readonly baseUrl = 'http://127.0.0.1:9090/'
  private sanitizer = inject(DomSanitizer);
  gameId = input.required();
  gameUrl() : string {
    return this.baseUrl + this.gameId();
  }
  safeGameUrl() : SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(this.gameUrl());
  }
}
