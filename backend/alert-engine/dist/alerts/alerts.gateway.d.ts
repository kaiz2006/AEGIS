import { OnGatewayConnection } from '@nestjs/websockets';
import { Server } from 'socket.io';
export declare class AlertsGateway implements OnGatewayConnection {
    server: Server;
    handleConnection(): void;
    broadcastNewAlert(alert: unknown): void;
}
