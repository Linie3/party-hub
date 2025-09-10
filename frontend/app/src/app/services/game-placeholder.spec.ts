import { TestBed } from '@angular/core/testing';

import { GamePlaceholderService } from './game-placeholder.service';

describe('GamePlaceholderInterface', () => {
  let service: GamePlaceholderService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GamePlaceholderService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
