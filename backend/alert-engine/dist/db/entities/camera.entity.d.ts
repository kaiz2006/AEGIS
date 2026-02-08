import { Alert } from './alert.entity';
export declare class Camera {
    id: string;
    externalId: string;
    locationId: string;
    description?: string | null;
    active: boolean;
    alerts: Alert[];
}
