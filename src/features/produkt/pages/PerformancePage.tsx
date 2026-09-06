import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { SimpleChart, ChartFrame } from '@/components/ui/Charts';
import { PERF, CHART_PRODUKT, CHART_CHURN } from '@/domain/produktData';
import { Activity, CheckCircle2, AlertCircle, Cpu, Zap, Clock, Headphones } from 'lucide-react';

export function PerformancePage() {
  const metricIcons = [Activity, Zap, Cpu, Cpu, Clock, Headphones];

  return (
    <div className="product-v2-container" data-testid="product-performance-cockpit">
      {/* Header mit Kontext */}
      <SectionHeader
        eyebrow="Produkt & Qualitätsmetriken"
        title={PERF.title}
        description="System-Performanz, Produktaktivierung, KI-Nutzung und Telemetriewerte des Geschäftsjahres 2025."
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
            <Badge variant="cyan">Telemetrie 2025</Badge>
            <Badge variant="mint">{PERF.metrics.length} Kernmetriken</Badge>
            <Badge variant="neutral">Audit: Q4 2025</Badge>
          </div>
        }
      />

      {/* 6 Kernmetriken KPI-Grid mit dynamischer Status-Ermittlung */}
      <div className="product-v2-kpi-grid">
        {PERF.metrics.map((m, idx) => {
          const isErreicht = m.val.includes('erreicht');
          const isVerfehlt = m.val.includes('verfehlt');
          const accentColor = isErreicht ? 'var(--color-primary)' : isVerfehlt ? '#FF7A3D' : 'var(--color-text)';
          const badgeVariant = isErreicht ? 'mint' : isVerfehlt ? 'orange' : 'neutral';
          const Icon = metricIcons[idx] || Activity;

          // Val String aufteilen (z.B. "99,7 % (Ziel: 99,5 % · erreicht)")
          const parenIdx = m.val.indexOf('(');
          const mainVal = parenIdx > 0 ? m.val.substring(0, parenIdx).trim() : m.val;
          const noteVal = parenIdx > 0 ? m.val.substring(parenIdx).replace(/[()]/g, '').trim() : '';

          return (
            <div
              key={m.label}
              className="product-v2-panel"
              style={{
                padding: 'var(--space-4) var(--space-5)',
                border: isVerfehlt
                  ? '1px solid rgba(255, 122, 61, 0.3)'
                  : '1px solid rgba(0, 217, 198, 0.25)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 'var(--space-3)',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-2)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <Icon size={16} style={{ color: accentColor }} />
                    <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: 500 }}>
                      {m.label}
                    </span>
                  </div>
                  <Badge variant={badgeVariant}>
                    {isErreicht ? 'Erreicht' : isVerfehlt ? 'Verfehlt' : 'Info'}
                  </Badge>
                </div>

                <div
                  style={{
                    fontSize: '26px',
                    fontWeight: 700,
                    fontFamily: 'var(--font-display)',
                    color: accentColor,
                    margin: '4px 0',
                  }}
                >
                  {mainVal}
                </div>
              </div>

              {noteVal && (
                <div
                  style={{
                    padding: 'var(--space-2) var(--space-3)',
                    background: isVerfehlt ? 'rgba(255, 122, 61, 0.05)' : 'rgba(0, 217, 198, 0.05)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '11px',
                    color: 'var(--color-text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-1)',
                  }}
                >
                  {isErreicht ? (
                    <CheckCircle2 size={12} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
                  ) : (
                    <AlertCircle size={12} style={{ color: '#FF7A3D', flexShrink: 0 }} />
                  )}
                  <span>{noteVal}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Visualisierungs-Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 'var(--space-5)' }}>
        <ChartFrame
          title="Produkt-Aktivierung & KI-Nutzung (2025)"
          subtitle="Entwicklung der Aktivierungsrate und KI-Scoring-Nutzung über die Quartale Q1–Q4"
          sourceLabel="Telemetrie 2025"
        >
          <SimpleChart config={CHART_PRODUKT} />
        </ChartFrame>

        <ChartFrame
          title="Kündigungsgründe & Churn-Ursachen (2025)"
          subtitle="Verteilung der Abwanderungsursachen (Account-Churn 2,8 %/Monat)"
          sourceLabel="Customer Success Audit"
        >
          <SimpleChart config={CHART_CHURN} />
        </ChartFrame>
      </div>
    </div>
  );
}
