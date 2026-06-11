import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  public getHealth(): string {
    return 'Fluxio API Online';
  }
}
