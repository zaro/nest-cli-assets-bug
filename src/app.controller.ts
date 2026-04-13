import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import path from 'path';
import fs from 'fs';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {
    const filesDir = path.join(__dirname, 'static');

    const files = fs.readdirSync(filesDir).filter((file) => file.endsWith('.txt'));
    console.log('Files in static directory:', files);
  }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
