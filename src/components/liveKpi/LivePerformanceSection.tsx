import React from 'react';
import { Badge } from '@/components/ui/Badge';
import { LiveKpiCard } from './LiveKpiCard';
import { StreamingAreaChart } from './StreamingAreaChart';
import { LiveArrMixDonut } from './LiveArrMixDonut';
import { LiveFunnelBarChart } from './LiveFunnelBarChart';
import { LiveActivityFeed } from './LiveActivityFeed';

export interface LivePerformanceSectionProps {
  className?: string;
}

export const LivePerformanceSection = React.memo(function LivePerformanceSection({
  className,
}: LivePerformanceSectionProps) {
  return (
    <section
      data-testid="live-performance-section"
      className={className}
      aria-label="Live Performance Bereich (Ebene C)"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-4, 16px)',
        width: '100%',
        minWidth: 0,
      }}
    >
      {/* Abschnittstitel & Ebene-C-Kennzeichnung */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '8px',
          paddingBottom: '4px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <h2
            style={{
              color: 'var(--color-text)',
              fontFamily: 'var(--font-display)',
              fontSize: '18px',
              fontWeight: 700,
              letterSpacing: '-0.01em',
              margin: 0,
            }}
          >
            Live Performance
          </h2>
          <Badge variant="cyan" style={{ fontSize: '10px', padding: '2px 8px' }}>
            Ebene C · bestätigte Live-Ist-Daten
          </Badge>
        </div>

        <div style={{ color: 'var(--color-text-dim)', fontSize: '11.5px' }}>
          Realtime-Snapshots aus n8n / Supabase Live Feed
        </div>
      </div>

      {/* 12-Spalten-Grid (Desktop) / Einspaltig gestapelt (Tablet/Mobile) */}
      <div className="live-performance-grid">
        {/* Reihe 1: Die 3 Kern-Karten (je 4 Spalten auf Desktop) */}
        <div className="live-performance-col-4" style={{ minWidth: 0 }}>
          <LiveKpiCard
            kpiId="arr"
            title="Live ARR"
            description="Jährlich wiederkehrender Umsatz (Realtime)"
            fallbackUnit="€"
          />
        </div>

        <div className="live-performance-col-4" style={{ minWidth: 0 }}>
          <LiveKpiCard
            kpiId="mrr"
            title="Live MRR"
            description="Monatlich wiederkehrender Umsatz (Realtime)"
            fallbackUnit="€"
          />
        </div>

        <div className="live-performance-col-4" style={{ minWidth: 0 }}>
          <LiveKpiCard
            kpiId="pipeline_coverage"
            title="Live Pipeline Coverage"
            description="Pipeline-Deckungsfaktor (Realtime)"
            fallbackUnit="x"
          />
        </div>

        {/* Reihe 2: ARR-Graph (8 Spalten) und ARR-Mix (4 Spalten) */}
        <div className="live-performance-col-8" style={{ minWidth: 0 }}>
          <StreamingAreaChart />
        </div>

        <div className="live-performance-col-4" style={{ minWidth: 0 }}>
          <LiveArrMixDonut />
        </div>

        {/* Reihe 3: Funnel (8 Spalten) und Activity Feed (4 Spalten) */}
        <div className="live-performance-col-8" style={{ minWidth: 0 }}>
          <LiveFunnelBarChart />
        </div>

        <div className="live-performance-col-4" style={{ minWidth: 0 }}>
          <LiveActivityFeed />
        </div>
      </div>
    </section>
  );
});
