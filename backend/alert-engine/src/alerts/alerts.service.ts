import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Alert, AlertSeverity } from '../db/entities/alert.entity';
import { RulesEngine } from '../rules/rules.engine';
import { DetectionEvent } from '../rules/rules.types';
import { RedisService } from '../redis/redis.service';
import { KafkaProducer } from '../mq/kafka.producer';
import { AlertsGateway } from './alerts.gateway';

@Injectable()
export class AlertsService {
  constructor(
    @InjectRepository(Alert) private readonly repo: Repository<Alert>,
    private readonly rulesEngine: RulesEngine,
    private readonly redisService: RedisService,
    private readonly producer: KafkaProducer,
    private readonly gateway: AlertsGateway,
  ) {}

  private detectionHash(event: DetectionEvent): string {
    return [
      event.type,
      event.locationId,
      event.cameraId ?? '',
      Math.round(new Date(event.timestamp).getTime() / 5000),
    ].join(':');
  }

  async handleDetectionEvent(event: DetectionEvent): Promise<void> {
    const scored = this.rulesEngine.evaluate(event);
    if (!scored) return;

    const client = this.redisService.getClient();
    const hash = this.detectionHash(event);
    const key = `alerts:dedup:${hash}`;
    const existing = await client.get(key);
    if (existing) return;
    await client.set(key, '1', { EX: 10 });

    const alert = this.repo.create({
      type: scored.type,
      severity: scored.severity as AlertSeverity,
      confidence: event.confidence,
      locationId: event.locationId,
      metadata: {
        reasons: scored.reason,
        attributes: event.attributes,
        score: scored.score,
        cameraId: event.cameraId,
      },
    });

    const saved = await this.repo.save(alert);

    const payload = {
      id: saved.id,
      type: saved.type,
      severity: saved.severity,
      locationId: saved.locationId,
      createdAt: saved.createdAt,
      metadata: saved.metadata,
    };

    await this.producer.emitAlertEvent(payload);
    this.gateway.broadcastNewAlert(payload);
  }

  async listAlerts(query: {
    limit?: number;
    offset?: number;
    severity?: AlertSeverity[];
  }): Promise<[Alert[], number]> {
    const qb = this.repo.createQueryBuilder('a').orderBy('a.createdAt', 'DESC');

    if (query.severity && query.severity.length > 0) {
      qb.andWhere('a.severity = ANY(:sev)', { sev: query.severity });
    }

    qb.take(query.limit ?? 50).skip(query.offset ?? 0);
    return qb.getManyAndCount();
  }
}

