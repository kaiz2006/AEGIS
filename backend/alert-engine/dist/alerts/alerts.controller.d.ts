import { AlertsService } from './alerts.service';
import { Alert } from '../db/entities/alert.entity';
export declare class AlertsController {
    private readonly alertsService;
    constructor(alertsService: AlertsService);
    list(limit?: number, offset?: number, severity?: string): Promise<{
        data: Alert[];
        total: number;
    }>;
}
