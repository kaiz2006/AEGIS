import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Kafka, Producer } from 'kafkajs';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class KafkaProducer implements OnModuleDestroy {
  private readonly producer: Producer;

  constructor(private readonly configService: ConfigService) {
    const kafka = new Kafka({
      clientId: 'aegis-alert-engine',
      brokers: this.configService.get<string[]>('kafka.brokers') ?? ['kafka:9092'],
    });
    this.producer = kafka.producer();
    void this.producer.connect();
  }

  async emitAlertEvent(payload: unknown): Promise<void> {
    await this.producer.send({
      topic: 'alert.events',
      messages: [{ value: JSON.stringify(payload) }],
    });
  }

  async onModuleDestroy(): Promise<void> {
    await this.producer.disconnect();
  }
}

