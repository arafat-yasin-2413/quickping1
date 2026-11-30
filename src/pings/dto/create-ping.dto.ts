import { IsNotEmpty, IsObject, IsOptional, IsString } from "class-validator";

export class CreatePingDto {
    
    @IsString()
    @IsNotEmpty()
    channel: string;

    @IsString()
    @IsNotEmpty()
    event: string;

    @IsObject()
    @IsOptional()
    payload?: Record<string, unknown>;
}