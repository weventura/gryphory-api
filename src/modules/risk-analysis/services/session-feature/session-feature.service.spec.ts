import { Test, TestingModule } from '@nestjs/testing';
import { SessionFeatureService } from './session-feature.service';

describe('SessionFeatureService', () => {
  let service: SessionFeatureService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SessionFeatureService],
    }).compile();

    service = module.get<SessionFeatureService>(SessionFeatureService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
