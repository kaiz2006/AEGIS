import { io, type Socket } from 'socket.io-client';

let socket: Socket | null = null;

export function getAlertSocket(token?: string): Socket {
  if (!socket) {
    socket = io(`${process.env.NEXT_PUBLIC_ALERT_WS_URL}/alerts`, {
      transports: ['websocket'],
      auth: token ? { token } : undefined,
    });
  }
  return socket;
}

