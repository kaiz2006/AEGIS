'use client';
import { useEffect, useState } from 'react';
import { getAlertSocket } from '../../lib/websocketClient';
import AlertCard from './AlertCard';

export type Alert = {
  id: string;
  type: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  locationId: string;
  createdAt: string;
  metadata?: any;
};

export default function AlertFeed() {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    const token = ''; // TODO: supply JWT from auth
    const socket = getAlertSocket(token);

    const onNewAlert = (alert: Alert) => {
      setAlerts((prev) => [alert, ...prev].slice(0, 100));
    };

    socket.on('alert:new', onNewAlert);

    return () => {
      socket.off('alert:new', onNewAlert);
    };
  }, []);

  return (
    <div className="flex flex-col h-full">
      <header className="p-3 border-b border-slate-800 flex justify-between items-center">
        <div>
          <h2 className="text-sm font-semibold tracking-wide text-slate-200 uppercase">
            Real-time Alerts
          </h2>
          <p className="text-xs text-slate-400">Highest priority at top</p>
        </div>
      </header>
      <div className="flex-1 overflow-auto p-3 space-y-2">
        {alerts.map((a) => (
          <AlertCard key={a.id} alert={a} />
        ))}
        {alerts.length === 0 && (
          <div className="text-xs text-slate-500">Waiting for alerts…</div>
        )}
      </div>
    </div>
  );
}

