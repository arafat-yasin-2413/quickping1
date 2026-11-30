import { Injectable } from '@nestjs/common';
import { CreatePingDto } from './dto/create-ping.dto.js';
import { randomUUID } from 'crypto';


export interface PingRecord {
    id: string;
    channel: string;
    event: string;
    payload: Record<string, unknown>;
    createdAt: string;
}

@Injectable()
export class PingsService {

    private readonly pings: PingRecord[] = [];

    create(dto: CreatePingDto): PingRecord {
        const record: PingRecord = {
            id: randomUUID(),
            channel: dto.channel,
            event: dto.event,
            payload: dto.payload ?? {},
            createdAt: new Date().toISOString(),
        };

        this.pings.unshift(record);
        return record;
    }

    findAll(): PingRecord[] {
        return this.pings;
    }
}
