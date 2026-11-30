import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PingsModule } from './pings/pings.module.js';

@Module({
  imports: [PingsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
