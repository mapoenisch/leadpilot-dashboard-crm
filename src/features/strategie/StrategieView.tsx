import React from 'react';
import { OkrsPage } from './pages/OkrsPage';
import { BalancedScorecardPage } from './pages/BalancedScorecardPage';
import { GrowthDriversPage } from './pages/GrowthDriversPage';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { MASSNAHMEN, RISIKO } from '@/domain/strategieData';

export interface StrategieViewProps {
  activeSubView?: string;
}

export function StrategieView({ activeSubView = 's-okr' }: StrategieViewProps) {
  if (activeSubView === 's-bsc') return <BalancedScorecardPage />;
  if (activeSubView === 's-treiber') return <GrowthDriversPage />;

  if (activeSubView === 's-massnahmen') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Strategie" title={MASSNAHMEN.title} description="Priorisiertes Maßnahmenportfolio." />
        <Card padding="0">
          <Table
            columns={[{ key: 'name', label: 'Maßnahme' }, { key: 'prio', label: 'Priorität', render: (r: any) => <Badge variant="orange">{r.prio}</Badge> }, { key: 'owner', label: 'Owner' }]}
            rows={MASSNAHMEN.items}
          />
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-risiko') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Strategie" title="Risikoregister" description="Identifizierte Unternehmensrisiken & Vorbeugemaßnahmen." />
        <Card padding="0">
          <Table columns={RISIKO.headers.map((h, i) => ({ key: String(i), label: h }))} rows={RISIKO.rows.map(r => ({ 0: r[0], 1: r[1], 2: r[2], 3: r[3] }))} />
        </Card>
      </div>
    );
  }

  return <OkrsPage />;
}
