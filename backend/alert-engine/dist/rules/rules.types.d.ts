export interface DetectionEvent {
    id: string;
    type: string;
    model: string;
    confidence: number;
    locationId: string;
    cameraId?: string;
    timestamp: string;
    attributes?: Record<string, unknown>;
}
export interface ScoredAlert {
    type: string;
    severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    score: number;
    reason: string[];
}
