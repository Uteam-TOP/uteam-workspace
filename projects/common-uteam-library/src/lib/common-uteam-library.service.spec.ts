import { TestBed } from '@angular/core/testing';

import { CommonUteamLibraryService } from './common-uteam-library.service';

describe('CommonUteamLibraryService', () => {
  let service: CommonUteamLibraryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CommonUteamLibraryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
