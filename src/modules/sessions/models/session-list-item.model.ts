export class SessionListItemModel {
  constructor(
    public sessionId: string,
    public status: string,
    public startedAt: number,
    public endedAt: number | null,
    public lastActivityAt: number,
    public duration: string,
    public totalEvents: number,
    public riskScore: number,
  ) {}
}
