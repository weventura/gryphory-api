import { Injectable } from '@nestjs/common';

import { ExtractedFeaturesModel } from '../../models/extracted-features.model';
import { EventModel } from '../../../events/models/event.model';

@Injectable()
export class FeatureExtractionService {
  public extract(events: Array<EventModel>): ExtractedFeaturesModel {
    const clicks = events.filter((event) => event.type === 'click');
    const scrolls = events.filter((event) => event.type === 'scroll');
    const keydowns = events.filter((event) => event.type === 'keydown');
    const mouseMoves = events.filter((event) => event.type === 'mousemove');

    const sessionDuration =
      events.length > 0
        ? events[events.length - 1].timestamp - events[0].timestamp
        : 0;

    const avgMouseSpeed =
      mouseMoves.length > 0
        ? mouseMoves.reduce(
            (acc, event) => acc + Number(event.payload?.mouseSpeed || 0),

            0,
          ) / mouseMoves.length
        : 0;

    const avgTimeBetweenKeys =
      keydowns.length > 0
        ? keydowns.reduce(
            (acc, event) => acc + Number(event.payload?.timeBetweenKeys || 0),

            0,
          ) / keydowns.length
        : 0;

    const mouseDistance = mouseMoves.reduce(
      (acc, event) => acc + Number(event.payload?.distance || 0),

      0,
    );

    return new ExtractedFeaturesModel(
      clicks.length,
      scrolls.length,
      keydowns.length,
      sessionDuration,
      avgMouseSpeed,
      avgTimeBetweenKeys,
      mouseDistance,
    );
  }
}
