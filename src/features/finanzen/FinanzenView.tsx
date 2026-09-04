import React from 'react';
import { PnLPage } from './pages/PnLPage';
import { BalanceSheetPage } from './pages/BalanceSheetPage';
import { UnitEconomicsPage } from './pages/UnitEconomicsPage';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { SimpleChart, ChartFrame } from '@/components/ui/Charts';
import { BUDGET, CHART_BUDGET } from '@/domain/finanzenData';

export interface FinanzenViewProps {
  activeSubView?: string;
}

export function FinanzenView({ activeSubView = 's-guv' }: FinanzenViewProps) {
  if (activeSubView === 's-bilanz') return <BalanceSheetPage />;
  if (activeSubView === 's-unit') return <UnitEconomicsPage />;
  if (activeSubView === 's-budget') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Finanzen" title={BUDGET.title} description="Geplante Ausgaben und Ressourcenverteilung." />
        <ChartFrame
          title="Budget- und Kostenallokation 2026"
          subtitle="Geplante Mittelverwendung (€ 830.000 Gesamtbudget)"
          sourceLabel="Budgetplanung 2026"
        >
          <SimpleChart config={CHART_BUDGET} />
        </ChartFrame>
        <Card padding="0">
          <Table columns={[{ key: 'area', label: 'Bereich' }, { key: 'budget', label: 'Budget' }, { key: 'share', label: 'Anteil' }]} rows={BUDGET.allocations} />
        </Card>
      </div>
    );
  }
  return <PnLPage />;
}
