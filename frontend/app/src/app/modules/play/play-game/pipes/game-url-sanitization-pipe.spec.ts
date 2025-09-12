import { GameUrlSanitizationPipe } from './game-url-sanitization-pipe';
import {inject} from '@angular/core';
import {DomSanitizer} from '@angular/platform-browser';

describe('GameUrlSanitazionPipe', () => {
  it('create an instance', () => {
    const pipe = new GameUrlSanitizationPipe(inject(DomSanitizer));
    expect(pipe).toBeTruthy();
  });
});
