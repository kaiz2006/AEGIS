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
Object.defineProperty(exports, "__esModule", { value: true });
exports.KafkaConsumer = void 0;
const common_1 = require("@nestjs/common");
const kafkajs_1 = require("kafkajs");
const config_1 = require("@nestjs/config");
const alerts_service_1 = require("../alerts/alerts.service");
let KafkaConsumer = class KafkaConsumer {
    constructor(configService, alertsService) {
        this.configService = configService;
        this.alertsService = alertsService;
        const kafka = new kafkajs_1.Kafka({
            clientId: 'aegis-alert-engine',
            brokers: this.configService.get('kafka.brokers') ?? ['kafka:9092'],
        });
        this.consumer = kafka.consumer({
            groupId: this.configService.get('kafka.groupId') ?? 'alert-engine',
        });
    }
    async onModuleInit() {
        await this.consumer.connect();
        await this.consumer.subscribe({
            topic: 'detection.events',
            fromBeginning: false,
        });
        await this.consumer.run({
            eachMessage: async (payload) => {
                const { message } = payload;
                if (!message.value)
                    return;
                const event = JSON.parse(message.value.toString());
                await this.alertsService.handleDetectionEvent(event);
            },
        });
    }
    async onModuleDestroy() {
        await this.consumer.disconnect();
    }
};
exports.KafkaConsumer = KafkaConsumer;
exports.KafkaConsumer = KafkaConsumer = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        alerts_service_1.AlertsService])
], KafkaConsumer);
//# sourceMappingURL=kafka.consumer.js.map