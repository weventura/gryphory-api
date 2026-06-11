import { ExtractedFeaturesModel } from './extracted-features.model';

export class RiskSignalModel {
  constructor(
    public type: string,
    public risk: number,
  ) {}
}

export class RiskAnalysisResponseModel {
  constructor(
    public sessionId: string,
    public features: ExtractedFeaturesModel,
    public signals: Array<RiskSignalModel>,
    public riskScore: number,
  ) {}
}
