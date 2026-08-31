import React from 'react';

export interface ChartDataset {
  label?: string;
  data: number[];
  color?: string;
  colors?: string[];
  fill?: boolean;
}

export interface ChartConfig {
  type: 'line' | 'bar' | 'doughnut';
  labels: string[];
  datasets: ChartDataset[];
}

export function SimpleChart({ config, height = 220 }: { config: ChartConfig; height?: number }) {
  if (!config || !config.labels || !config.datasets) return null;

  const { type, labels, datasets } = config;

  if (type === 'doughnut') {
    const ds = datasets[0];
    const total = ds.data.reduce((a, b) => a + b, 0);
    let currentAngle = 0;
    const colors = ds.colors || ['#00D9C6', '#7CEFE6', '#FF7A3D', '#FF9A66', '#A7B0BA'];

    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '10px 0' }}>
        <svg width="140" height="140" viewBox="-1.1 -1.1 2.2 2.2" style={{ transform: 'rotate(-90deg)' }}>
          {ds.data.map((val, idx) => {
            const sliceAngle = (val / total) * 2 * Math.PI;
            const x1 = Math.cos(currentAngle);
            const y1 = Math.sin(currentAngle);
            const x2 = Math.cos(currentAngle + sliceAngle);
            const y2 = Math.sin(currentAngle + sliceAngle);
            const largeArc = sliceAngle > Math.PI ? 1 : 0;
            const pathData = `M 0 0 L ${x1} ${y1} A 1 1 0 ${largeArc} 1 ${x2} ${y2} Z`;
            currentAngle += sliceAngle;
            return <path key={idx} d={pathData} fill={colors[idx % colors.length]} stroke="var(--color-surface)" strokeWidth="0.04" />;
          })}
          <circle cx="0" cy="0" r="0.6" fill="var(--color-surface)" />
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px' }}>
          {labels.map((label, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: (ds.colors || colors)[idx % colors.length] }} />
              <span style={{ color: 'var(--color-text-muted)' }}>{label}:</span>
              <strong style={{ color: 'var(--color-text)' }}>{ds.data[idx]} ({Math.round((ds.data[idx] / total) * 100)}%)</strong>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'bar') {
    const allVals = datasets.flatMap((d) => d.data);
    const maxVal = Math.max(...allVals, 1);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '10px 0' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '16px', height: `${height}px`, paddingBottom: '24px', borderBottom: '1px solid var(--color-border-soft)' }}>
          {labels.map((label, lIdx) => (
            <div key={lIdx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: '4px' }}>
              <div style={{ display: 'flex', gap: '4px', alignItems: 'flex-end', height: '100%', width: '100%', justifyContent: 'center' }}>
                {datasets.map((ds, dIdx) => {
                  const val = ds.data[lIdx] || 0;
                  const hPct = Math.max(5, (val / maxVal) * 100);
                  const color = ds.color || (ds.colors ? ds.colors[lIdx] : '#00D9C6');
                  return (
                    <div
                      key={dIdx}
                      title={`${ds.label || ''}: ${val}`}
                      style={{
                        width: datasets.length > 1 ? '16px' : '28px',
                        height: `${hPct}%`,
                        background: color,
                        borderRadius: '4px 4px 0 0',
                        transition: 'height 300ms ease',
                      }}
                    />
                  );
                })}
              </div>
              <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '6px', whiteSpace: 'nowrap' }}>{label}</span>
            </div>
          ))}
        </div>
        {datasets.length > 1 && (
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', fontSize: '11.5px', marginTop: '4px' }}>
            {datasets.map((ds, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '2px', background: ds.color || '#00D9C6' }} />
                <span style={{ color: 'var(--color-text-muted)' }}>{ds.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Line Chart
  const allVals = datasets.flatMap((d) => d.data);
  const maxVal = Math.max(...allVals, 1);
  const minVal = Math.min(...allVals, 0);
  const range = maxVal - minVal || 1;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '10px 0' }}>
      <svg width="100%" height={height} viewBox={`0 0 ${labels.length * 60} ${height}`}>
        {datasets.map((ds, dIdx) => {
          const points = ds.data.map((val, idx) => {
            const x = (idx / (labels.length - 1 || 1)) * (labels.length * 60 - 40) + 20;
            const y = height - 30 - ((val - minVal) / range) * (height - 50);
            return { x, y, val };
          });

          const pathD = points.reduce((acc, p, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`, '');
          const fillD = `${pathD} L ${points[points.length - 1].x} ${height - 20} L ${points[0].x} ${height - 20} Z`;

          return (
            <g key={dIdx}>
              {ds.fill && <path d={fillD} fill={ds.color || '#00D9C6'} opacity="0.15" />}
              <path d={pathD} fill="none" stroke={ds.color || '#00D9C6'} strokeWidth="2.5" />
              {points.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r="4" fill={ds.color || '#00D9C6'} stroke="var(--color-surface)" strokeWidth="2" />
              ))}
            </g>
          );
        })}
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--color-text-muted)', padding: '0 10px' }}>
        {labels.map((l, i) => (
          <span key={i}>{l}</span>
        ))}
      </div>
      {datasets.length > 1 && (
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', fontSize: '11.5px', marginTop: '4px' }}>
          {datasets.map((ds, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: ds.color || '#00D9C6' }} />
              <span style={{ color: 'var(--color-text-muted)' }}>{ds.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
