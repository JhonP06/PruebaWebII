import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { activatedGuardGuard } from './activated-guard-guard';

describe('activatedGuardGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => activatedGuardGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
