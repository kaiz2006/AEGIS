import { Repository } from 'typeorm';
import { Alert, AlertSeverity } from '../db/entities/alert.entity';
import { RulesEngine } from '../rules/rules.engine';
import { DetectionEvent } from '../rules/rules.types';
import { RedisService } from '../redis/redis.service';
import { KafkaProducer } from '../mq/kafka.producer';
import { AlertsGateway } from './alerts.gateway';
export declare class AlertsService {
    private readonly repo;
    private readonly rulesEngine;
    private readonly redisService;
    private readonly producer;
    private readonly gateway;
    constructor(repo: Repository<Alert>, rulesEngine: RulesEngine, redisService: RedisService, producer: KafkaProducer, gateway: AlertsGateway);
    private detectionHash;
    handleDetectionEvent(event: DetectionEvent): Promise<void>;
    listAlerts(query: {
        limit?: number;
        offset?: number;
        severity?: AlertSeverity[];
    }): Promise<[Alert[], number]>;
}
