import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';

import { Model } from 'mongoose';

import { EventModel } from '../../models/event.model';
import { Session } from '../../../sessions/models/session.model';

import { FeatureExtractionService } from '../../../risk-analysis/services/feature-extraction/feature-extraction.service';
import { RiskEngineService } from '../../../risk-analysis/services/risk-engine/risk-engine.service';
import { SessionFeature } from '../../../risk-analysis/models/session-feature.model';
import { SessionFeatureService } from '../../../risk-analysis/services/session-feature/session-feature.service';
import { SessionStatus } from '../../../sessions/enums/status.enum';

@Injectable()
export class EventsService {
  constructor(
    @InjectModel('Event')
    private readonly model: Model<EventModel>,

    @InjectModel('Session')
    private readonly sessionModel: Model<Session>,

    private readonly featureExtractionService: FeatureExtractionService,
    private readonly riskEngineService: RiskEngineService,
    private readonly sessionFeaturesService: SessionFeatureService,
  ) {}

  public async createBatch(
    events: Array<EventModel>,
  ): Promise<Array<EventModel>> {
    const savedEvents = await this.model.insertMany(events);

    if (events.length === 0) {
      return savedEvents;
    }

    const sessionId = events[0].sessionId;

    const lastActivityAt = Math.max(...events.map((event) => event.timestamp));

    await this.sessionModel.updateOne(
      {
        sessionId,
      },
      {
        $inc: {
          totalEvents: events.length,
        },

        $set: {
          lastActivityAt,
          status: SessionStatus.ACTIVE,
        },
      },
    );

    const sessionEvents = await this.model.find({
      sessionId,
    });

    const features = this.featureExtractionService.extract(sessionEvents);

    await this.sessionFeaturesService.save(
      new SessionFeature(
        sessionId,

        features.totalClicks,
        features.totalScrolls,
        features.totalKeydowns,

        features.sessionDuration,

        features.avgMouseSpeed,
        features.avgTimeBetweenKeys,
        features.mouseDistance,

        Date.now(),
      ),
    );

    const riskAnalysis = this.riskEngineService.analyze(features);

    await this.sessionModel.updateOne(
      {
        sessionId,
      },
      {
        $set: {
          riskScore: riskAnalysis.riskScore,
        },
      },
    );

    return savedEvents;
  }
}
