import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Alert } from '../db/entities/alert.entity';
import { AlertsService } from './alerts.service';
import { AlertsController } from './alerts.controller';
import { RulesModule } from '../rules/rules.module';
import { RedisModule } from '../redis/redis.module';
import { KafkaProducer } from '../mq/kafka.producer';
import { AlertsGateway } from './alerts.gateway';

@Module({
  imports: [TypeOrmModule.forFeature([Alert]), RulesModule, RedisModule],
  controllers: [AlertsController],
  providers: [AlertsService, KafkaProducer, AlertsGateway],
  exports: [AlertsService],
})
export class AlertsModule {}

