export default function IncidentTimeline() {
  return (
    <div className="bg-slate-900/80 rounded-xl border border-slate-800 h-full p-3 flex flex-col">
      <header className="mb-2">
        <h2 className="text-sm font-semibold tracking-wide text-slate-200 uppercase">
          Incident Timeline
        </h2>
        <p className="text-xs text-slate-400">
          Chronological view of recent high-priority alerts.
        </p>
      </header>
      <div className="flex-1 overflow-auto text-xs text-slate-500">
        {/* TODO: populate from alert history */}
        <p>No incidents loaded.</p>
      </div>
    </div>
  );
}

