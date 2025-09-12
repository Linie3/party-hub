import { TestBed } from '@angular/core/testing';

import { InputDevicesStorage } from './input-devices-storage';

describe('InputDevices', () => {
  let service: InputDevicesStorage;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InputDevicesStorage);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
