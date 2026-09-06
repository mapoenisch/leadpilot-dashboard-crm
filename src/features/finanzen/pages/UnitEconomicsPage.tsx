import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SimpleChart, ChartFrame } from '@/components/ui/Charts';
import { UNIT, CHART_MRR26, CHART_CHURN26 } from '@/domain/finanzenData';

export function UnitEconomicsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Finanzen" title={UNIT.title} description="SaaS Wirtschaftlichkeits-Kennzahlen & Projektionen." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">SaaS Unit Economics</Badge>
          <Badge variant="neutral">Projektion 2026</Badge>
        </div>
      </div>

      {/* KPI Metrics Cards */}
      <div className="fachbereiche-v2-grid-4">
        {UNIT.metrics.map((m) => (
          <Card key={m.label} variant="glass" style={{ border: '1px solid var(--color-border)' }}>
            <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{m.label}</div>
            <div style={{ fontSize: '26px', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-primary)', marginTop: '4px' }}>{m.val}</div>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-5)' }}>
        <ChartFrame
          title="MRR-Projektion 2026 (€)"
          subtitle="Monatliche MRR-Wachstumserwartung für 2026"
          sourceLabel="Finanzmodell 2026"
        >
          <SimpleChart config={CHART_MRR26} />
        </ChartFrame>

        <ChartFrame
          title="Churn- & Trial-Entwicklung 2026 (%)"
          subtitle="Entwicklung der Abwanderungs- und Testraten"
          sourceLabel="Unit Economics"
        >
          <SimpleChart config={CHART_CHURN26} />
        </ChartFrame>
      </div>
    </div>
  );
}
