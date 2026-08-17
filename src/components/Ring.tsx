export default function Ring({
  value, max, label, unit, size = 96, stroke = 9,
}: { value: number; max: number; label: string; unit?: string; size?: number; stroke?: number }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = max > 0 ? Math.min(1, value / max) : 0;
  const over = value > max;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id="ringg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#b56bff" />
            <stop offset="100%" stopColor="#ff6bcb" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--surface-3)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke={over ? '#ff6b6b' : 'url(#ringg)'} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - pct)}
          style={{ transition: 'stroke-dashoffset .4s ease' }} />
      </svg>
      <div style={{ marginTop: -Math.round(size / 2) - 14, textAlign: 'center', pointerEvents: 'none' }}>
        <div style={{ fontSize: 20, fontWeight: 800 }}>{Math.round(value)}</div>
        <div className="tiny mute2">/ {Math.round(max)}{unit ? ` ${unit}` : ''}</div>
      </div>
      <div className="tiny mute2" style={{ marginTop: 8 }}>{label}</div>
    </div>
  );
}
