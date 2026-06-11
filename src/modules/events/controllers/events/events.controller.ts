import { Body, Controller, Post } from '@nestjs/common';

import { EventsService } from '../../services/events/events.service';

import { EventModel } from '../../models/event.model';

@Controller('v1/events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Post('batch')
  public async post(
    @Body()
    body: {
      events: Array<EventModel>;
    },
  ) {
    try {
      const events = body.events.map(
        (event) =>
          new EventModel(
            event.clientId,
            event.sessionId,
            event.type,
            event.timestamp,
            event.payload,
          ),
      );

      return await this.eventsService.createBatch(events);
    } catch (err) {
      console.log('error', err);
    }
  }
}
