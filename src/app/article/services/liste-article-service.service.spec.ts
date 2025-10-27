import { TestBed } from '@angular/core/testing';

import { ListeArticleServiceService } from './liste-article-service.service';

describe('ListeArticleServiceService', () => {
  let service: ListeArticleServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ListeArticleServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
