import { Test, TestingModule } from '@nestjs/testing';
import { RiskEngineService } from './risk-engine.service';

describe('RiskEngineService', () => {
  let service: RiskEngineService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RiskEngineService],
    }).compile();

    service = module.get<RiskEngineService>(RiskEngineService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
