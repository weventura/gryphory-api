import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { EventsController } from './controllers/events/events.controller';
import { EventsService } from './services/events/events.service';
import { EventSchema } from './schemas/event.schema';
import { SessionSchema } from '../sessions/schemas/session.schema';
import { RiskAnalysisModule } from '../risk-analysis/risk-analysis.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: 'Event',
        schema: EventSchema,
      },
      {
        name: 'Session',
        schema: SessionSchema,
      },
    ]),
    RiskAnalysisModule,
  ],
  controllers: [EventsController],
  providers: [EventsService],
})
export class EventsModule {}
