import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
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
      <SectionHeader eyebrow="Vertrieb & Marketing" title="Sales Funnel 2025" description="Conversion-Raten über alle Trichterstufen." />

      {/* 1. Stepped Stage Funnel */}
      <ChartFrame
        title="Sales Pipeline Funnel Stufen (FY 2025)"
        subtitle="Durchlaufende Leads, Stufen-Conversion und Engpass-Erkennung"
        sourceLabel="CRM Funnel 2025"
      >
        <SteppedFunnelChart stages={funnelStages} unit="Leads" />
      </ChartFrame>

      {/* 2. Quarterly Progression */}
      <ChartFrame
        title="Quartalsverlauf Funnel-Stufen 2025"
        subtitle="Verteilung nach Leads, MQL, SQL und Neukunden je Quartal"
        sourceLabel="Quartalsbericht 2025"
      >
        <SimpleChart config={FUNNEL.chart as any} />
      </ChartFrame>

      <Card padding="0">
        <Table columns={FUNNEL.headers.map((h, i) => ({ key: String(i), label: h }))} rows={FUNNEL.rows.map(r => ({ 0: r[0], 1: r[1], 2: r[2], 3: r[3], 4: r[4], 5: r[5], 6: r[6], 7: r[7] }))} />
      </Card>
      <Alert variant="warning" title={FUNNEL.note.title}>{FUNNEL.note.paragraphs[0]}</Alert>
    </div>
  );
}
