import { TestBed } from '@angular/core/testing';

import { TeamsStorage } from './teams-storage';

describe('Teams', () => {
  let service: TeamsStorage;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TeamsStorage);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
