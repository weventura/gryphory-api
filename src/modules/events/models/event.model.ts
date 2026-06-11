export class EventModel {
  constructor(
    public clientId: string,
    public sessionId: string,
    public type: string,
    public timestamp: number,
    public payload: Record<string, unknown>,
  ) {}
}
