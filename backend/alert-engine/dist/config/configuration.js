"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = () => ({
    app: {
        env: process.env.NODE_ENV || 'development',
    },
    db: {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT || '5432'),
    },
    redis: {
        host: process.env.REDIS_HOST || 'redis',
        port: Number(process.env.REDIS_PORT || '6379'),
    },
    kafka: {
        brokers: (process.env.KAFKA_BROKERS || 'kafka:9092').split(','),
        groupId: process.env.KAFKA_GROUP_ID || 'alert-engine',
    },
    security: {
        jwtSecret: process.env.JWT_SECRET || 'dev-secret-change',
    },
});
//# sourceMappingURL=configuration.js.map