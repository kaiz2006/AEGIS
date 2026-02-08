import { OnModuleDestroy } from '@nestjs/common';
import { RedisClientType } from 'redis';
export declare class RedisService implements OnModuleDestroy {
    private readonly client;
    constructor();
    getClient(): RedisClientType;
    onModuleDestroy(): Promise<void>;
}
