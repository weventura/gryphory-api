import { Test, TestingModule } from '@nestjs/testing';
import { FeatureExtractionService } from './feature-extraction.service';

describe('FeatureExtractionService', () => {
  let service: FeatureExtractionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FeatureExtractionService],
    }).compile();

    service = module.get<FeatureExtractionService>(FeatureExtractionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
