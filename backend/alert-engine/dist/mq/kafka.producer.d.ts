import { OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
export declare class KafkaProducer implements OnModuleDestroy {
    private readonly configService;
    private readonly producer;
    constructor(configService: ConfigService);
    emitAlertEvent(payload: unknown): Promise<void>;
    onModuleDestroy(): Promise<void>;
}
