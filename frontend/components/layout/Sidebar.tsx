'use client';

import { useState } from 'react';

export function Sidebar() {
  const [watchlistEnabled, setWatchlistEnabled] = useState(true);

  return (
    <aside className="w-64 border-r border-slate-800 bg-slate-950/80 backdrop-blur-md p-3 flex flex-col">
      <div className="mb-4">
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
          AEGIS
        </h2>
        <p className="text-sm text-slate-200">Command Center</p>
      </div>
      <nav className="space-y-1 text-sm text-slate-300 mb-4">
        <div className="px-2 py-1 rounded bg-slate-800/80 text-sky-300 font-medium">
          Dashboard
        </div>
        <button className="w-full text-left px-2 py-1 rounded hover:bg-slate-800/70 transition-colors">
          Incidents
        </button>
        <button className="w-full text-left px-2 py-1 rounded hover:bg-slate-800/70 transition-colors">
          Cameras
        </button>
        <button className="w-full text-left px-2 py-1 rounded hover:bg-slate-800/70 transition-colors">
          Analytics
        </button>
      </nav>
      <div className="mt-auto space-y-3 text-xs text-slate-300">
        <div className="flex items-center justify-between">
          <span>DB Watchlist Matching</span>
          <button
            type="button"
            onClick={() => setWatchlistEnabled((v) => !v)}
            className={`w-9 h-5 rounded-full border flex items-center px-0.5 transition-colors ${
              watchlistEnabled
                ? 'bg-emerald-500/30 border-emerald-400'
                : 'bg-slate-800 border-slate-600'
            }`}
          >
            <span
              className={`h-4 w-4 rounded-full bg-white transform transition-transform ${
                watchlistEnabled ? 'translate-x-4' : ''
              }`}
            />
          </button>
        </div>
        <p className="text-[10px] text-slate-500">
          When enabled, detected faces are matched against authorized watchlist
          records in the backend database. (UI toggle only; backend policy can
          enforce this independently.)
        </p>
      </div>
    </aside>
  );
}

