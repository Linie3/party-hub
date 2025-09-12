import { TestBed } from '@angular/core/testing';

import { GamePlaceholderMode } from './game-placeholder-mode';

describe('GamePlaceholderInterface', () => {
  let service: GamePlaceholderMode;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GamePlaceholderMode);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
