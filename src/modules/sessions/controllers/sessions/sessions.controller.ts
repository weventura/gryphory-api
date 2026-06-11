import { Body, Controller, Get, Param, Post } from '@nestjs/common';

import { Session } from '../../models/session.model';
import { SessionsService } from '../../services/sessions/sessions.service';

@Controller('v1/sessions')
export class SessionsController {
  constructor(private readonly sessionsService: SessionsService) {}

  @Post()
  public async post(
    @Body()
    body: {
      clientId: string;
      metadata?: Session['metadata'];
    },
  ) {
    try {
      const session = await this.sessionsService.create(
        body.clientId,
        body.metadata,
      );

      return session;
    } catch (err) {
      console.log('error ', err);
    }
  }

  @Post(':sessionId/abandon')
  public async abandon(
    @Param('sessionId')
    sessionId: string,
  ) {
    return await this.sessionsService.abandon(sessionId);
  }

  @Get(':clientId')
  public async get(
    @Param('clientId')
    clientId: string,
  ) {
    return await this.sessionsService.getSessionList(clientId);
  }
}
