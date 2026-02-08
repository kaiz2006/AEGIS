type Severity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export default function PriorityBadge({ severity }: { severity: Severity }) {
  const colorMap: Record<Severity, string> = {
    LOW: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/40',
    MEDIUM: 'bg-amber-500/10 text-amber-300 border-amber-500/40',
    HIGH: 'bg-orange-500/10 text-orange-300 border-orange-500/40',
    CRITICAL: 'bg-red-600/10 text-red-300 border-red-600/60',
  };

  return (
    <span
      className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold tracking-wide ${colorMap[severity]}`}
    >
      {severity}
    </span>
  );
}

