import { TestBed } from '@angular/core/testing';

import { GameWindowMode } from './game-window-mode';

describe('GameInterface', () => {
  let service: GameWindowMode;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GameWindowMode);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
