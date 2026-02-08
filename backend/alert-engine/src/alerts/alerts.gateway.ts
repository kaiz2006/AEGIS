import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
} from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: [/^https?:\/\/localhost:\d+$/],
    credentials: true,
  },
  namespace: '/alerts',
})
export class AlertsGateway implements OnGatewayConnection {
  @WebSocketServer()
  server!: Server;

  // TODO: Implement JWT-based auth for WebSocket connections
  handleConnection(): void {
    // connection hook
  }

  broadcastNewAlert(alert: unknown): void {
    this.server.emit('alert:new', alert);
  }
}

