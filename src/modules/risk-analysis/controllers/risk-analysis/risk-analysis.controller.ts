import { Controller, Get, Param } from '@nestjs/common';

import { RiskAnalysisService } from '../../services/risk-analysis/risk-analysis.service';

@Controller('v1/risk-analysis')
export class RiskAnalysisController {
  constructor(private readonly riskAnalysisService: RiskAnalysisService) {}

  @Get(':sessionId')
  public async get(
    @Param('sessionId')
    sessionId: string,
  ) {
    return await this.riskAnalysisService.analyze(sessionId);
  }
}
