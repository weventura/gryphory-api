export class ExtractedFeaturesModel {
  constructor(
    public totalClicks: number,
    public totalScrolls: number,
    public totalKeydowns: number,
    public sessionDuration: number,
    public avgMouseSpeed: number,
    public avgTimeBetweenKeys: number,
    public mouseDistance: number,
  ) {}
}
