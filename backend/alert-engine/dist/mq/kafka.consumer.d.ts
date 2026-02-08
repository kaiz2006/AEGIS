import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AlertsService } from '../alerts/alerts.service';
export declare class KafkaConsumer implements OnModuleInit, OnModuleDestroy {
    private readonly configService;
    private readonly alertsService;
    private readonly consumer;
    constructor(configService: ConfigService, alertsService: AlertsService);
    onModuleInit(): Promise<void>;
    onModuleDestroy(): Promise<void>;
}
