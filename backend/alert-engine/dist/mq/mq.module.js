"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MQModule = void 0;
const common_1 = require("@nestjs/common");
const kafka_consumer_1 = require("./kafka.consumer");
const kafka_producer_1 = require("./kafka.producer");
const alerts_module_1 = require("../alerts/alerts.module");
let MQModule = class MQModule {
};
exports.MQModule = MQModule;
exports.MQModule = MQModule = __decorate([
    (0, common_1.Module)({
        imports: [alerts_module_1.AlertsModule],
        providers: [kafka_consumer_1.KafkaConsumer, kafka_producer_1.KafkaProducer],
        exports: [kafka_producer_1.KafkaProducer],
    })
], MQModule);
//# sourceMappingURL=mq.module.js.map