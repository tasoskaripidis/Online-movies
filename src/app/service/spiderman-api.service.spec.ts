import { TestBed } from '@angular/core/testing';

import { SpidermanApiService } from './spiderman-api.service';

describe('SpidermanApiService', () => {
  let service: SpidermanApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SpidermanApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
