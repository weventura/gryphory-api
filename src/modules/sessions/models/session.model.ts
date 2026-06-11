import { SessionStatus } from '../enums/status.enum';

export class Session {
  constructor(
    public clientId: string,
    public sessionId: string,
    public status: SessionStatus,
    public startedAt: number,
    public endedAt: number | null,
    public lastActivityAt: number,
    public totalEvents: number,
    public riskScore: number,
    public metadata?: {
      userAgent?: string;
      language?: string;
      platform?: string;
      screenWidth?: number;
      screenHeight?: number;
    },
  ) {}
}
