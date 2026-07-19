import { TestBed } from '@angular/core/testing';

import { RankingService } from './rankingService';

xdescribe('RankingService', () => {
  let service: RankingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RankingService);
  });

  xit('should be created', () => {
    expect(service).toBeTruthy();
  });
});
