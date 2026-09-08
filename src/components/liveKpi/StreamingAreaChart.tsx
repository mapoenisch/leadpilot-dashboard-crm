import React, { useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { useLiveKpiHistory } from '@/hooks/useLiveKpiHistory';
import { MANAGEMENT_CHART_THEME } from '@/components/ui/charts/managementChartTheme';

export interface StreamingAreaChartProps {
  className?: string;
}

function formatEur(value: number): string {
  return `${Math.round(value).toLocaleString('de-DE')} €`;
}

function formatTime(isoString: string): string {
  try {
    const d = new Date(isoString);
    if (isNaN(d.getTime())) return isoString;
    return d.toLocaleTimeString('de-DE', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  } catch {
    return isoString;
  }
}

export const StreamingAreaChart = React.memo(function StreamingAreaChart({
  className,
}: StreamingAreaChartProps) {
  const { history, status, error } = useLiveKpiHistory('arr');

  const framerReducedMotion = useReducedMotion();
  const shouldReduceMotion =
    Boolean(framerReducedMotion) ||
    (typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // Filterung: Maximal 30 Punkte, begrenzt auf die letzten 30 Minuten
  const chartData = useMemo(() => {
    if (!history || history.length === 0) return [];
    const now = Date.now();
    const thirtyMinMs = 30 * 60 * 1000;

    return history
      .filter((snap) => {
        const t = new Date(snap.occurredAt).getTime();
        return !isNaN(t) && now - t <= thirtyMinMs;
      })
      .slice(-30)
      .map((snap) => ({
        timestamp: snap.occurredAt,
        timeLabel: formatTime(snap.occurredAt),
        value: snap.value,
        quality: snap.qualityStatus,
      }));
  }, [history]);

  // Status-Text ermitteln
  let statusText = '';
  if (status === 'unconfigured') {
    statusText = 'Supabase nicht konfiguriert – keine Live-ARR-Historie verfügbar.';
  } else if (status === 'loading') {
    statusText = 'Lade Live-ARR-Historie...';
  } else if (status === 'offline') {
    statusText = 'Warte auf Live-Feed (Offline) – keine aktuellen Ereignisse.';
  } else if (status === 'error') {
    statusText = `Verbindungsfehler beim Abruf der Historie: ${error?.message || 'Nicht erreichbar'}`;
  } else if (chartData.length === 0) {
    statusText = 'Noch keine ARR-Ereignisse im 30-Minuten-Fenster erfasst.';
  }

  const hasData = chartData.length > 0;

  return (
    <Card
      data-testid="live-performance-arr-chart"
      variant="glass"
      className={className}
      role="region"
      aria-label="Live ARR Verlaufsgraph (30-Minuten-Fenster)"
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        minHeight: '340px',
        border: '1px solid rgba(0, 242, 254, 0.2)',
        position: 'relative',
        overflow: 'hidden',
        minWidth: 0,
      }}
    >
      <div>
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            marginBottom: '12px',
          }}
        >
          <div>
            <h3
              style={{
                color: 'var(--color-text)',
                fontFamily: 'var(--font-display)',
                fontSize: '15px',
                fontWeight: 600,
                margin: 0,
              }}
            >
              Live ARR Verlauf (30 Min)
            </h3>
            <span style={{ color: 'var(--color-text-dim)', fontSize: '11px' }}>
              Streaming-Ebene C · maximal 30 Datenpunkte
            </span>
          </div>
          <Badge variant={status === 'live' ? 'mint' : 'neutral'} style={{ fontSize: '9.5px' }}>
            {status === 'live' ? `${chartData.length} Punkte` : status}
          </Badge>
        </div>

        {/* Visual Chart Area */}
        {hasData ? (
          <div style={{ width: '100%', height: '220px', minWidth: 0 }} aria-hidden="true">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 12, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="liveArrAreaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00f2fe" stopOpacity={0.32} />
                    <stop offset="100%" stopColor="#00f2fe" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  stroke={MANAGEMENT_CHART_THEME.colors.grid}
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="timeLabel"
                  stroke={MANAGEMENT_CHART_THEME.colors.neutral}
                  fontSize={10}
                  tickLine={false}
                  axisLine={{ stroke: 'rgba(0, 217, 198, 0.15)' }}
                />
                <YAxis
                  stroke={MANAGEMENT_CHART_THEME.colors.neutral}
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(val) => `${Math.round(val / 1000)}k €`}
                  domain={['auto', 'auto']}
                />
                <Tooltip
                  contentStyle={{
                    background: MANAGEMENT_CHART_THEME.colors.darkBg,
                    border: '1px solid rgba(0, 242, 254, 0.3)',
                    borderRadius: '6px',
                    fontSize: '11px',
                    color: '#ffffff',
                  }}
                  formatter={(val: any) => [formatEur(Number(val)), 'ARR']}
                  labelFormatter={(lbl) => `Zeit: ${lbl}`}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#00f2fe"
                  strokeWidth={2}
                  fill="url(#liveArrAreaGradient)"
                  isAnimationActive={!shouldReduceMotion}
                  animationDuration={200}
                  dot={(props: any) => {
                    const isLast = props.index === chartData.length - 1;
                    if (!isLast) return <g key={props.key || `empty-${props.index}`} />;
                    return (
                      <g key={`halo-${props.index}`}>
                        <circle
                          cx={props.cx}
                          cy={props.cy}
                          r={7}
                          fill="none"
                          stroke="#00f2fe"
                          strokeWidth={2}
                          opacity={0.7}
                        />
                        <circle cx={props.cx} cy={props.cy} r={3.5} fill="#00f2fe" />
                      </g>
                    );
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div
            style={{
              padding: '24px 16px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px dashed var(--color-border)',
              margin: '16px 0',
              textAlign: 'center',
            }}
          >
            <div style={{ color: 'var(--color-text-muted)', fontSize: '12px', fontStyle: 'italic' }}>
              {statusText}
            </div>
          </div>
        )}
      </div>

      {/* Zugängliche Textalternative unterhalb des Charts */}
      <div
        style={{
          marginTop: '12px',
          paddingTop: '8px',
          borderTop: '1px solid var(--color-border-soft)',
          fontSize: '11px',
          color: 'var(--color-text-dim)',
        }}
      >
        <span style={{ fontWeight: 600, color: 'var(--color-text-muted)' }}>
          Textalternative (ARR-Verlauf):{' '}
        </span>
        {hasData ? (
          <span>
            {chartData.length} Datenpunkte im Fenster. Start: {chartData[0].timeLabel} (
            {formatEur(chartData[0].value)}), Aktuell: {chartData[chartData.length - 1].timeLabel} (
            {formatEur(chartData[chartData.length - 1].value)}).
          </span>
        ) : (
          <span>{statusText}</span>
        )}
      </div>
    </Card>
  );
});
