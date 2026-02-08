import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { createClient, RedisClientType } from 'redis';

@Injectable()
export class RedisService implements OnModuleDestroy {
  private readonly client: RedisClientType;

  constructor() {
    this.client = createClient({
      url: `redis://${process.env.REDIS_HOST || 'redis'}:${
        process.env.REDIS_PORT || 6379
      }`,
    });

    this.client.on('error', (err) => {
      // eslint-disable-next-line no-console
      console.error('Redis error', err);
    });

    void this.client.connect();
  }

  getClient(): RedisClientType {
    return this.client;
  }

  async onModuleDestroy(): Promise<void> {
    await this.client.quit();
  }
}

