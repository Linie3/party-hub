import {ChangeDetectionStrategy, Component, ElementRef, inject, input, ViewChild} from '@angular/core';
import {DomSanitizer, SafeResourceUrl} from '@angular/platform-browser';
import {
  FromGameMessageType,
  GameWindowService,
  GameWindowState,
  ToGameMessageType
} from '../../../services/game-window.service';
import {GameUrlSanitizationPipe} from '../../../pipes/game-url-sanitization.pipe';

interface MessageObject {
  type : string,
  message : Object
}

@Component({
  selector: 'app-game-window',
  imports: [
    GameUrlSanitizationPipe
  ],
  templateUrl: './game-window.html',
  styleUrl: './game-window.scss'
})
export class GameWindow {

  private readonly baseUrl = 'http://127.0.0.1:9090/'
  private channel = new MessageChannel()
  private port = this.channel.port1
  @ViewChild('iframe') gameFrame !: ElementRef;

  constructor(protected gameWindowService : GameWindowService) {

    gameWindowService.gameWindowState.subscribe(value => {
      switch (value.gameWindowState) {
        case GameWindowState.Unloaded:
          break
        case GameWindowState.Load:
        case GameWindowState.Play:
        case GameWindowState.Test:
          break
      }
    })
  }

  gameId = input.required();
  gameUrl() : string {
    return this.baseUrl + this.gameId();
  }

  onLoad() {
    this.port.onmessage = ev => this.onMessage(ev.data)
    this.gameWindowService.channelToGame.subscribe(value => {
      this.port.postMessage(JSON.stringify({
        type: ToGameMessageType[value.type],
        data: value.data
      }))
    })
    this.gameFrame.nativeElement.contentWindow.postMessage('port', '*', [this.channel.port2])
  }

  onMessage(message: string) {
    let messageObject : MessageObject = JSON.parse(message)
    this.gameWindowService.channelFromGame.next({
      type: FromGameMessageType[messageObject.type as keyof typeof FromGameMessageType],
      data: messageObject.message
    })
  }
}
