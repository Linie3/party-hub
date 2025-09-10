import { TestBed } from '@angular/core/testing';

import { InputDevices } from './input-devices';

describe('InputDevices', () => {
  let service: InputDevices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InputDevices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
