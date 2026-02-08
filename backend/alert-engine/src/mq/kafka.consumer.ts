import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Kafka, Consumer, EachMessagePayload } from 'kafkajs';
import { ConfigService } from '@nestjs/config';
import { AlertsService } from '../alerts/alerts.service';

@Injectable()
export class KafkaConsumer implements OnModuleInit, OnModuleDestroy {
  private readonly consumer: Consumer;

  constructor(
    private readonly configService: ConfigService,
    private readonly alertsService: AlertsService,
  ) {
    const kafka = new Kafka({
      clientId: 'aegis-alert-engine',
      brokers: this.configService.get<string[]>('kafka.brokers') ?? ['kafka:9092'],
    });
    this.consumer = kafka.consumer({
      groupId: this.configService.get<string>('kafka.groupId') ?? 'alert-engine',
    });
  }

  async onModuleInit(): Promise<void> {
    await this.consumer.connect();
    await this.consumer.subscribe({
      topic: 'detection.events',
      fromBeginning: false,
    });

    await this.consumer.run({
      eachMessage: async (payload: EachMessagePayload) => {
        const { message } = payload;
        if (!message.value) return;
        const event = JSON.parse(message.value.toString());
        await this.alertsService.handleDetectionEvent(event);
      },
    });
  }

  async onModuleDestroy(): Promise<void> {
    await this.consumer.disconnect();
  }
}

