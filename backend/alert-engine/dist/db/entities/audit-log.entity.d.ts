export declare class AuditLog {
    id: string;
    userId: string;
    action: string;
    details?: Record<string, unknown> | null;
    createdAt: Date;
    sourceIp: string;
}
