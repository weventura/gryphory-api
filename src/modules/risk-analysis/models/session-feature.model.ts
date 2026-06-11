import { ExtractedFeaturesModel } from './extracted-features.model';

export class SessionFeature extends ExtractedFeaturesModel {
  constructor(
    public sessionId: string,

    totalClicks: number,
    totalScrolls: number,
    totalKeydowns: number,

    sessionDuration: number,

    avgMouseSpeed: number,
    avgTimeBetweenKeys: number,
    mouseDistance: number,

    public updatedAt: number,
  ) {
    super(
      totalClicks,
      totalScrolls,
      totalKeydowns,
      sessionDuration,
      avgMouseSpeed,
      avgTimeBetweenKeys,
      mouseDistance,
    );
  }
}
