import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { SimpleChart, ChartFrame } from '@/components/ui/Charts';
import { PERF, CHART_PRODUKT, CHART_CHURN } from '@/domain/produktData';

export function PerformancePage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Produkt" title={PERF.title} description="System-Performanz & Verarbeitungsmetriken." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)' }}>
        {PERF.metrics.map((m) => (
          <Card key={m.label}>
            <div style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>{m.label}</div>
            <div style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 700, margin: '6px 0' }}>{m.val}</div>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-5)' }}>
        <ChartFrame
          title="Produkt-Aktivierung & KI-Nutzung (2025)"
          subtitle="Nutzungsintensität nach Produktmodulen"
          sourceLabel="Telemetrie 2025"
        >
          <SimpleChart config={CHART_PRODUKT} />
        </ChartFrame>

        <ChartFrame
          title="Kündigungsgründe & Churn-Ursachen (2025)"
          subtitle="Verteilung der Abwanderungsursachen"
          sourceLabel="Customer Success"
        >
          <SimpleChart config={CHART_CHURN} />
        </ChartFrame>
      </div>
    </div>
  );
}
