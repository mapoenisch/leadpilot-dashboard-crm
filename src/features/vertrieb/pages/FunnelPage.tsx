import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Alert } from '@/components/ui/Alert';
import { SimpleChart, ChartFrame, SteppedFunnelChart } from '@/components/ui/Charts';
import { FUNNEL } from '@/domain/vertriebData';

export function FunnelPage() {
  const funnelStages = [
    { name: 'Leads gesamt', count: 1776, conversionRateToNext: 29.0 },
    { name: 'MQL', count: 516, conversionRateToNext: 37.2 },
    { name: 'SQL', count: 192, conversionRateToNext: 56.3, isBottleneck: true, bottleneckReason: 'Trial-Conversion Hebel' },
    { name: 'Angebote', count: 108, conversionRateToNext: 43.5 },
    { name: 'Neukunden (Won)', count: 47 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Vertrieb & Marketing" title="Sales Funnel 2025" description="Conversion-Raten über alle Trichterstufen." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">CRM Funnel 2025</Badge>
          <Badge variant="neutral">5 Trichterstufen</Badge>
        </div>
      </div>

      {/* 1. Stepped Stage Funnel */}
      <ChartFrame
        title="Sales Pipeline Funnel Stufen (FY 2025)"
        subtitle="Durchlaufende Leads, Stufen-Conversion und Engpass-Erkennung"
        sourceLabel="CRM Funnel 2025"
      >
        <div className="fachbereiche-v2-funnel-chart-responsive">
          <SteppedFunnelChart stages={funnelStages} unit="Leads" />
        </div>
      </ChartFrame>

      {/* 2. Quarterly Progression */}
      <ChartFrame
        title="Quartalsverlauf Funnel-Stufen 2025"
        subtitle="Verteilung nach Leads, MQL, SQL und Neukunden je Quartal"
        sourceLabel="Quartalsbericht 2025"
      >
        <SimpleChart config={FUNNEL.chart as any} />
      </ChartFrame>

      <Card padding="0" variant="glass" style={{ border: '1px solid var(--color-border)' }}>
        {/* Desktop & Tablet semantic table */}
        <div className="fachbereiche-v2-desktop-table">
          <table className="fachbereiche-v2-table">
            <thead>
              <tr>
                {FUNNEL.headers.map((h: string, idx: number) => (
                  <th key={idx} scope="col">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FUNNEL.rows.map((r: string[], rIdx: number) => (
                <tr key={rIdx}>
                  <td style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{r[0]}</td>
                  <td>{r[1]}</td>
                  <td>{r[2]}</td>
                  <td>{r[3]}</td>
                  <td>{r[4]}</td>
                  <td style={{ fontWeight: 600, color: 'var(--color-text)' }}>{r[5]}</td>
                  <td><Badge variant="cyan">{r[6]}</Badge></td>
                  <td><Badge variant={r[7].includes('Engpass') ? 'orange' : 'mint'}>{r[7]}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile semantic cards */}
        <div className="fachbereiche-v2-mobile-cards" style={{ padding: 'var(--space-3)' }}>
          {FUNNEL.rows.map((r: string[], rIdx: number) => (
            <div key={rIdx} className="fachbereiche-v2-mobile-card">
              <div className="fachbereiche-v2-mobile-card-header">
                <div className="fachbereiche-v2-mobile-card-title">{r[0]}</div>
                <Badge variant={r[7].includes('Engpass') ? 'orange' : 'mint'}>{r[7]}</Badge>
              </div>
              <div className="fachbereiche-v2-mobile-card-row">
                <span className="fachbereiche-v2-mobile-card-label">Gesamt 2025:</span>
                <span className="fachbereiche-v2-mobile-card-value" style={{ fontWeight: 600, color: 'var(--color-text)' }}>{r[5]}</span>
              </div>
              <div className="fachbereiche-v2-mobile-card-row">
                <span className="fachbereiche-v2-mobile-card-label">Conversion:</span>
                <span className="fachbereiche-v2-mobile-card-value"><Badge variant="cyan">{r[6]}</Badge></span>
              </div>
              <div className="fachbereiche-v2-mobile-card-row">
                <span className="fachbereiche-v2-mobile-card-label">Q1 – Q4:</span>
                <span className="fachbereiche-v2-mobile-card-value">{r[1]} · {r[2]} · {r[3]} · {r[4]}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Alert variant="warning" title={FUNNEL.note.title}>{FUNNEL.note.paragraphs[0]}</Alert>
    </div>
  );
}
