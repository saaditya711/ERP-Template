import React from 'react';

// ─── Bar Chart ────────────────────────────────────────────────────────────────
export function BarChart({ data = [], title, height = 200, color = 'var(--primary)' }) {
  const max = Math.max(...data.map(d => d.value), 1);
  return (
    <div>
      {title && <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12, color: 'var(--text-2)' }}>{title}</div>}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height, padding: '0 4px' }}>
        {data.map((d, i) => (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, height: '100%' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', width: '100%' }}>
              <div
                className="chart-bar"
                title={`${d.label}: ${d.value}`}
                style={{
                  background: d.color || color,
                  borderRadius: '4px 4px 0 0',
                  height: `${(d.value / max) * 100}%`,
                  minHeight: 4,
                  width: '100%',
                }}
              />
            </div>
            <span style={{ fontSize: 10, color: 'var(--text-3)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100%' }}>
              {d.label}
            </span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
        <span style={{ fontSize: 11, color: 'var(--text-3)' }}>0</span>
        <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{max}</span>
      </div>
    </div>
  );
}

// ─── Donut Chart ──────────────────────────────────────────────────────────────
const PALETTE = ['#1a56db','#059669','#d97706','#dc2626','#7c3aed','#0891b2','#db2777'];

export function DonutChart({ data = [], title, size = 160 }) {
  const total  = data.reduce((s, d) => s + d.value, 0);
  const r      = 60, cx = size / 2, cy = size / 2, strokeW = 22;
  const circ   = 2 * Math.PI * r;
  let offset   = 0;

  const segments = data.map((d, i) => {
    const frac = d.value / (total || 1);
    const seg  = { ...d, frac, offset, color: d.color || PALETTE[i % PALETTE.length] };
    offset += frac;
    return seg;
  });

  return (
    <div>
      {title && <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12, color: 'var(--text-2)' }}>{title}</div>}
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ flexShrink: 0 }}>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--surface-3)" strokeWidth={strokeW} />
          {segments.map((s, i) => (
            <circle
              key={i} cx={cx} cy={cy} r={r} fill="none"
              stroke={s.color} strokeWidth={strokeW}
              strokeDasharray={`${s.frac * circ} ${circ}`}
              strokeDashoffset={`${-s.offset * circ}`}
              transform={`rotate(-90 ${cx} ${cy})`}
              className="donut-segment"
            />
          ))}
          <text x={cx} y={cy - 6}  textAnchor="middle" fontSize="20" fontWeight="700" fill="var(--text)">{total}</text>
          <text x={cx} y={cy + 14} textAnchor="middle" fontSize="11"              fill="var(--text-3)">total</text>
        </svg>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {segments.map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: s.color, flexShrink: 0 }} />
              <span style={{ fontSize: 12, color: 'var(--text-2)' }}>{s.label}</span>
              <span style={{ fontSize: 12, fontWeight: 500, marginLeft: 'auto', minWidth: 40, textAlign: 'right' }}>
                {s.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Line Chart ───────────────────────────────────────────────────────────────
export function LineChart({ data = [], title, height = 180, color = 'var(--primary)' }) {
  if (data.length < 2) return null;
  const vals  = data.map(d => d.value);
  const min   = Math.min(...vals), max = Math.max(...vals);
  const range = max - min || 1;
  const W = 500, H = height - 30;
  const xs = data.map((_, i) => (i / (data.length - 1)) * W);
  const ys = vals.map(v => H - ((v - min) / range) * (H - 20) - 10);
  const path = xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${x},${ys[i]}`).join(' ');
  const area = `${path} L${W},${H + 20} L0,${H + 20} Z`;

  return (
    <div>
      {title && <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 12, color: 'var(--text-2)' }}>{title}</div>}
      <svg viewBox={`0 0 ${W} ${height}`} style={{ width: '100%', height }} overflow="visible">
        <defs>
          <linearGradient id={`lg-${color.replace(/[^a-z]/gi,'')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor={color} stopOpacity="0.15" />
            <stop offset="100%" stopColor={color} stopOpacity="0"    />
          </linearGradient>
        </defs>
        <path d={area} fill={`url(#lg-${color.replace(/[^a-z]/gi,'')})`} />
        <path d={path} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {data.map((d, i) => (
          <g key={i}>
            <circle cx={xs[i]} cy={ys[i]} r="4" fill={color} stroke="white" strokeWidth="2" />
            <text x={xs[i]} y={height} textAnchor="middle" fontSize="10" fill="var(--text-3)">{d.label}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}
