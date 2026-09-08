import React, { useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  CartesianGrid,
} from 'recharts';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { useLiveKpiActivity } from '@/hooks/useLiveKpiActivity';
import { getLiveKpiDefinition } from '@/services/liveKpi/liveKpiDefinitions';
import { MANAGEMENT_CHART_THEME } from '@/components/ui/charts/managementChartTheme';

export interface LiveFunnelBarChartProps {
  className?: string;
}

const FUNNEL_IDS = [
  'pipeline_leads',
  'pipeline_mql',
  'pipeline_sql',
  'pipeline_offers',
  'pipeline_won',
] as const;

export const LiveFunnelBarChart = React.memo(function LiveFunnelBarChart({
  className,
}: LiveFunnelBarChartProps) {
  const { items, status } = useLiveKpiActivity(FUNNEL_IDS);

  const framerReducedMotion = useReducedMotion();
  const shouldReduceMotion =
    Boolean(framerReducedMotion) ||
    (typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const { stages, hasDegraded, confirmedCount } = useMemo(() => {
    const itemMap = new Map<string, (typeof items)[number]>();
    for (const item of items) {
      if (!itemMap.has(item.kpiId)) {
        itemMap.set(item.kpiId, item);
      }
    }

    let degradedFound = false;
    let confirmed = 0;

    const stageList = FUNNEL_IDS.map((id) => {
      const def = getLiveKpiDefinition(id);
      const label = def?.label || id;
      const found = itemMap.get(id);

      if (found && typeof found.value === 'number') {
        confirmed++;
        if (found.qualityStatus === 'degraded') degradedFound = true;
        return {
          id,
          label,
          hasValue: true,
          value: found.value,
          qualityStatus: found.qualityStatus,
        };
      }

      return {
        id,
        label,
        hasValue: false,
        value: null,
        qualityStatus: null,
      };
    });

    return {
      stages: stageList,
      hasDegraded: degradedFound,
      confirmedCount: confirmed,
    };
  }, [items]);

  // Chart-Daten: Nur Stufen mit bestätigtem Wert erhalten einen Balken
  const chartData = useMemo(() => {
    return stages.map((s) => ({
      name: s.label,
      value: s.hasValue ? s.value : 0,
      hasValue: s.hasValue,
      color: s.qualityStatus === 'degraded' ? '#ff7a3d' : '#00f2fe',
      quality: s.qualityStatus,
    }));
  }, [stages]);

  return (
    <Card
      data-testid="live-performance-funnel"
      variant="glass"
      className={className}
      role="region"
      aria-label="Live Funnel nach Stufe"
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
              Live Funnel nach Stufe
            </h3>
            <span style={{ color: 'var(--color-text-dim)', fontSize: '11px' }}>
              5 Stufen · Streaming-Ebene C
            </span>
          </div>
          <Badge variant={confirmedCount > 0 ? 'mint' : 'neutral'} style={{ fontSize: '9.5px' }}>
            {confirmedCount === 5 ? '5/5 Stufen aktiv' : `${confirmedCount}/5 bestätigt`}
          </Badge>
        </div>

        {/* Degraded Qualitätswarnung */}
        {hasDegraded && (
          <div style={{ marginBottom: '8px' }}>
            <Badge variant="orange" style={{ padding: '2px 8px', fontSize: '9.5px' }}>
              Qualität eingeschränkt (Degraded Snapshot in einer Stufe)
            </Badge>
          </div>
        )}

        {/* Recharts BarChart */}
        {confirmedCount > 0 ? (
          <div style={{ width: '100%', height: '200px', minWidth: 0 }} aria-hidden="true">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 12, left: -10, bottom: 0 }}>
                <CartesianGrid
                  stroke={MANAGEMENT_CHART_THEME.colors.grid}
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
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
                  domain={[0, 'auto']}
                />
                <Tooltip
                  contentStyle={{
                    background: '#051413',
                    border: '1px solid rgba(0, 242, 254, 0.3)',
                    borderRadius: '6px',
                    fontSize: '11px',
                    color: '#ffffff',
                  }}
                  formatter={(val: any, name: any, item: any) => {
                    if (!item.payload.hasValue) {
                      return ['Warte auf bestätigten Live-Wert', name];
                    }
                    return [`${Number(val).toLocaleString('de-DE')}`, name];
                  }}
                />
                <Bar
                  dataKey="value"
                  radius={[4, 4, 0, 0]}
                  isAnimationActive={!shouldReduceMotion}
                  animationDuration={200}
                >
                  {chartData.map((entry, idx) => (
                    <Cell
                      key={`bar-${idx}`}
                      fill={entry.hasValue ? entry.color : 'transparent'}
                    />
                  ))}
                </Bar>
              </BarChart>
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
              Warte auf bestätigte Funnel-Snapshots aus n8n / Live-Feed...
            </div>
          </div>
        )}
      </div>

      {/* Tabellenalternative für Barrierefreiheit und 375px Viewport */}
      <div
        style={{
          marginTop: '10px',
          paddingTop: '8px',
          borderTop: '1px solid var(--color-border-soft)',
          fontSize: '11px',
          overflowX: 'auto',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--color-text-muted)' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(42, 74, 67, 0.3)', textAlign: 'left' }}>
              <th style={{ padding: '2px 0', fontWeight: 600 }}>Stufe</th>
              <th style={{ padding: '2px 0', textAlign: 'right', fontWeight: 600 }}>Bestätigter Wert</th>
              <th style={{ padding: '2px 0', textAlign: 'right', fontWeight: 600 }}>Qualität</th>
            </tr>
          </thead>
          <tbody>
            {stages.map((stage) => (
              <tr key={stage.id} style={{ borderBottom: '1px solid rgba(42, 74, 67, 0.15)' }}>
                <td style={{ padding: '3px 0', color: 'var(--color-text)' }}>{stage.label}</td>
                <td
                  style={{
                    padding: '3px 0',
                    textAlign: 'right',
                    color: stage.hasValue ? '#00f2fe' : 'var(--color-text-dim)',
                    fontStyle: stage.hasValue ? 'normal' : 'italic',
                  }}
                >
                  {stage.hasValue && stage.value !== null
                    ? `${stage.value.toLocaleString('de-DE')}`
                    : 'Warte auf bestätigten Live-Wert'}
                </td>
                <td
                  style={{
                    padding: '3px 0',
                    textAlign: 'right',
                    color: stage.qualityStatus === 'degraded' ? '#ff7a3d' : 'var(--color-text-muted)',
                  }}
                >
                  {stage.hasValue
                    ? stage.qualityStatus === 'degraded'
                      ? 'Degraded'
                      : 'Gültig'
                    : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
});
