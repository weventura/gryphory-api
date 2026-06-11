import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';

import { RiskAnalysisResponseModel } from '../../models/risk-analysis-response.model';

import { RiskEngineService } from '../risk-engine/risk-engine.service';
import { SessionFeatureService } from '../session-feature/session-feature.service';

@Injectable()
export class RiskAnalysisService {
  constructor(
    private readonly sessionFeaturesService: SessionFeatureService,
    private readonly riskEngineService: RiskEngineService,
  ) {}

  public async analyze(sessionId: string): Promise<RiskAnalysisResponseModel> {
    try {
      const features =
        await this.sessionFeaturesService.getBySessionId(sessionId);

      if (!features) {
        throw new NotFoundException(
          'Features não encontradas para esta sessão',
        );
      }

      const riskAnalysis = this.riskEngineService.analyze(features);

      return new RiskAnalysisResponseModel(
        sessionId,
        features,
        riskAnalysis.signals,
        riskAnalysis.riskScore,
      );
    } catch (err) {
      console.log('Erro ao analisar sessão', err);

      throw new InternalServerErrorException(
        'Erro ao processar análise de risco',
      );
    }
  }
}
