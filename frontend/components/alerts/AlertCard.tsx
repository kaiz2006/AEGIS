import PriorityBadge from './PriorityBadge';
import type { Alert } from './AlertFeed';

export default function AlertCard({ alert }: { alert: Alert }) {
  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-lg px-3 py-2 flex items-center justify-between hover:border-sky-500/70 transition-colors">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-400">
            {alert.type}
          </span>
          <PriorityBadge severity={alert.severity} />
        </div>
        <div className="text-xs text-slate-400 flex gap-2">
          <span>Loc: {alert.locationId}</span>
          <span>
            {new Date(alert.createdAt).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
            })}
          </span>
        </div>
      </div>
    </div>
  );
}

