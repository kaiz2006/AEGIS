declare const _default: () => {
    app: {
        env: string;
    };
    db: {
        host: string | undefined;
        port: number;
    };
    redis: {
        host: string;
        port: number;
    };
    kafka: {
        brokers: string[];
        groupId: string;
    };
    security: {
        jwtSecret: string;
    };
};
export default _default;
