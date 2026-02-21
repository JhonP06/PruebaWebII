import { TestBed } from '@angular/core/testing';

import { FuturamaServices } from './futurama-services';

describe('FuturamaServices', () => {
  let service: FuturamaServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FuturamaServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
