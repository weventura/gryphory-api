import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { randomUUID } from 'crypto';

import { Session } from '../../models/session.model';
import { SessionListItemModel } from '../../models/session-list-item.model';
import { formatDuration } from '../../../../shared/helpers/format-duration.helper';
import { SessionStatus } from '../../enums/status.enum';

@Injectable()
export class SessionsService {
  constructor(
    @InjectModel('Session')
    private readonly model: Model<Session>,
  ) {}

  public async create(
    clientId: string,
    metadata?: Session['metadata'],
  ): Promise<Session> {
    const now = Date.now();

    const session = new this.model(
      new Session(
        clientId,
        `sess_${randomUUID()}`,
        SessionStatus.ACTIVE,
        now,
        null,
        now,
        0,
        0,
        metadata,
      ),
    );

    return await session.save();
  }

  public async abandon(sessionId: string): Promise<void> {
    await this.model.updateOne(
      {
        sessionId,
      },
      {
        $set: {
          status: SessionStatus.ABANDONED,
        },
      },
    );
  }

  public async getSessionList(
    clientId: string,
  ): Promise<Array<SessionListItemModel>> {
    const sessions = await this.model.find({
      clientId,
    });

    return sessions.map((session) => {
      const durationMs =
        (session.endedAt ?? session.lastActivityAt) - session.startedAt;

      return new SessionListItemModel(
        session.sessionId,
        session.status,
        session.startedAt,
        session.endedAt,
        session.lastActivityAt,
        formatDuration(durationMs),
        session.totalEvents ?? 0,
        session.riskScore ?? 0,
      );
    });
  }
}
