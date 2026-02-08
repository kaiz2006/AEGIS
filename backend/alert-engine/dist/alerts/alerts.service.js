"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlertsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const alert_entity_1 = require("../db/entities/alert.entity");
const rules_engine_1 = require("../rules/rules.engine");
const redis_service_1 = require("../redis/redis.service");
const kafka_producer_1 = require("../mq/kafka.producer");
const alerts_gateway_1 = require("./alerts.gateway");
let AlertsService = class AlertsService {
    constructor(repo, rulesEngine, redisService, producer, gateway) {
        this.repo = repo;
        this.rulesEngine = rulesEngine;
        this.redisService = redisService;
        this.producer = producer;
        this.gateway = gateway;
    }
    detectionHash(event) {
        return [
            event.type,
            event.locationId,
            event.cameraId ?? '',
            Math.round(new Date(event.timestamp).getTime() / 5000),
        ].join(':');
    }
    async handleDetectionEvent(event) {
        const scored = this.rulesEngine.evaluate(event);
        if (!scored)
            return;
        const client = this.redisService.getClient();
        const hash = this.detectionHash(event);
        const key = `alerts:dedup:${hash}`;
        const existing = await client.get(key);
        if (existing)
            return;
        await client.set(key, '1', { EX: 10 });
        const alert = this.repo.create({
            type: scored.type,
            severity: scored.severity,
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
    async listAlerts(query) {
        const qb = this.repo.createQueryBuilder('a').orderBy('a.createdAt', 'DESC');
        if (query.severity && query.severity.length > 0) {
            qb.andWhere('a.severity = ANY(:sev)', { sev: query.severity });
        }
        qb.take(query.limit ?? 50).skip(query.offset ?? 0);
        return qb.getManyAndCount();
    }
};
exports.AlertsService = AlertsService;
exports.AlertsService = AlertsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(alert_entity_1.Alert)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        rules_engine_1.RulesEngine,
        redis_service_1.RedisService,
        kafka_producer_1.KafkaProducer,
        alerts_gateway_1.AlertsGateway])
], AlertsService);
//# sourceMappingURL=alerts.service.js.map