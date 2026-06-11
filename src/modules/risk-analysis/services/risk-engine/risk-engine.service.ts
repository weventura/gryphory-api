import { Injectable } from '@nestjs/common';

import { ExtractedFeaturesModel } from '../../models/extracted-features.model';
import { RiskSignalModel } from '../../models/risk-analysis-response.model';

@Injectable()
export class RiskEngineService {
  public analyze(features: ExtractedFeaturesModel): {
    signals: Array<RiskSignalModel>;
    riskScore: number;
  } {
    const signals: Array<RiskSignalModel> = [];

    let riskScore = 0;

    if (features.avgMouseSpeed > 3) {
      signals.push(new RiskSignalModel('abnormal_mouse_speed', 40));

      riskScore += 40;
    }

    if (features.avgTimeBetweenKeys < 40) {
      signals.push(new RiskSignalModel('robotic_typing', 30));

      riskScore += 30;
    }

    if (features.totalClicks > 100) {
      signals.push(new RiskSignalModel('rage_click', 20));

      riskScore += 20;
    }

    return {
      signals,
      riskScore,
    };
  }
}
