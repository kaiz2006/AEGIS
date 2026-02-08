import { Camera } from './camera.entity';
export declare enum AlertSeverity {
    LOW = "LOW",
    MEDIUM = "MEDIUM",
    HIGH = "HIGH",
    CRITICAL = "CRITICAL"
}
export declare class Alert {
    id: string;
    type: string;
    severity: AlertSeverity;
    confidence: number;
    locationId: string;
    camera?: Camera | null;
    metadata?: Record<string, unknown> | null;
    acknowledged: boolean;
    acknowledgedAt?: Date | null;
    acknowledgedByUserId?: string | null;
    createdAt: Date;
    updatedAt: Date;
}
