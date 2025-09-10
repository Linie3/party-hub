import { TestBed } from '@angular/core/testing';

import { GamePageStateService } from './game-page-state.service';

describe('GamePageState', () => {
  let service: GamePageStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GamePageStateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
