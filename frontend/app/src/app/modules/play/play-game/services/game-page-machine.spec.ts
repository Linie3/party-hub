import { TestBed } from '@angular/core/testing';

import { GamePageMachine } from './game-page-machine';

describe('GamePageState', () => {
  let service: GamePageMachine;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GamePageMachine);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
