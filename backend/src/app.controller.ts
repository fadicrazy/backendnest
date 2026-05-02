import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello(): object {
    return {
      message: '🚗 DriveElite API is running!',
      version: '1.0.0',
      docs: '/api',
    };
  }
}
