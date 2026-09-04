import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { SimpleChart, ChartFrame } from '@/components/ui/Charts';
import { PLANUNG } from '@/domain/vertriebData';

export function PlanningPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Vertrieb & Marketing" title={PLANUNG.title} description="Geplante Kampagnen und Budgetallokation H2 2026." />

      {/* Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-5)' }}>
        <ChartFrame
          title="Marketing-Budget 6-Monats-Planung H2 2026 (€)"
          subtitle="Geplante Mittelverwendung je Monat"
          sourceLabel="Marketing-Plan 2026"
        >
          <SimpleChart config={PLANUNG.chartPlanbudget as any} />
        </ChartFrame>

        <ChartFrame
          title="Marketing-Ziel-KPIs (Basis 2025 vs. Ziel Jan 2027)"
          subtitle="Strategische Zielkennzahlen im Vergleich"
          sourceLabel="Strategie-Roadmap"
        >
          <SimpleChart config={PLANUNG.chartPlankpi as any} />
        </ChartFrame>
      </div>

      <Card padding="0">
        <Table columns={[{ key: 'name', label: 'Initiative' }, { key: 'budget', label: 'Budget' }, { key: 'target', label: 'Zielsetzung' }]} rows={PLANUNG.initiatives} />
      </Card>
    </div>
  );
}
