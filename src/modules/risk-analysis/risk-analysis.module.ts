import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { EventSchema } from '../events/schemas/event.schema';

import { RiskAnalysisController } from './controllers/risk-analysis/risk-analysis.controller';

import { FeatureExtractionService } from './services/feature-extraction/feature-extraction.service';
import { RiskEngineService } from './services/risk-engine/risk-engine.service';
import { RiskAnalysisService } from './services/risk-analysis/risk-analysis.service';
import { SessionFeatureService } from './services/session-feature/session-feature.service';

import { SessionFeatureSchema } from './schemas/session-feature.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: 'Event',
        schema: EventSchema,
      },
      {
        name: 'SessionFeature',
        schema: SessionFeatureSchema,
      },
    ]),
  ],
  controllers: [RiskAnalysisController],
  providers: [
    FeatureExtractionService,
    RiskEngineService,
    RiskAnalysisService,
    SessionFeatureService,
  ],
  exports: [
    FeatureExtractionService,
    RiskEngineService,
    SessionFeatureService,
    RiskAnalysisService,
  ],
})
export class RiskAnalysisModule {}
