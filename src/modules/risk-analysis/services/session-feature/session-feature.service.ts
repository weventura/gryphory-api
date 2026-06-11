import { Injectable } from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import { Model } from 'mongoose';

import { SessionFeature } from '../../models/session-feature.model';

@Injectable()
export class SessionFeatureService {
  constructor(
    @InjectModel('SessionFeature')
    private readonly model: Model<SessionFeature>,
  ) {}

  public async save(feature: SessionFeature): Promise<void> {
    await this.model.updateOne(
      {
        sessionId: feature.sessionId,
      },
      {
        $set: feature,
      },
      {
        upsert: true,
      },
    );
  }

  public async getBySessionId(
    sessionId: string,
  ): Promise<SessionFeature | null> {
    return await this.model.findOne({
      sessionId,
    });
  }
}
