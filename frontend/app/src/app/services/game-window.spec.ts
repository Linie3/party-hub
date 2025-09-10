import { TestBed } from '@angular/core/testing';

import { GameWindowService } from './game-window.service';

describe('GameInterface', () => {
  let service: GameWindowService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GameWindowService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
