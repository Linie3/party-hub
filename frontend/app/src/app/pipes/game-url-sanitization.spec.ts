import { GameUrlSanitizationPipe } from './game-url-sanitization.pipe';

describe('GameUrlSanitazionPipe', () => {
  it('create an instance', () => {
    const pipe = new GameUrlSanitizationPipe();
    expect(pipe).toBeTruthy();
  });
});
