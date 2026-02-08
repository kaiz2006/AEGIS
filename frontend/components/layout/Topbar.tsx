export function Topbar() {
  return (
    <header className="h-12 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md flex items-center justify-between px-4">
      <div className="text-xs text-slate-400 uppercase tracking-[0.2em]">
        Automated Ethical Governance &amp; Intelligence System
      </div>
      <div className="flex items-center gap-4 text-xs text-slate-300">
        <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/40">
          System Healthy
        </span>
        <span className="text-slate-400">Operator</span>
      </div>
    </header>
  );
}

