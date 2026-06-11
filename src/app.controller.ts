import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  public get(): string {
    return 'Fluxio API Online';
  }
}
