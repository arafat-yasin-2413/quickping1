import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreatePingDto } from './dto/create-ping.dto.js';
import { PingRecord, PingsService } from './pings.service.js';

@Controller('pings')
export class PingsController {
  constructor(private readonly pingsService: PingsService) {}

  @Post()
  createPing(@Body() createPingDto: CreatePingDto): PingRecord {
    return this.pingsService.create(createPingDto);
  }

  @Get()
  getAllPings(): PingRecord[] {
    return this.pingsService.findAll();
  }
}
