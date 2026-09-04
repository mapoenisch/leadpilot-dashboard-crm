import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { SimpleChart, ChartFrame } from '@/components/ui/Charts';
import { HEADCOUNT } from '@/domain/organisationData';

export function HeadcountPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Organisation" title="Headcount-Entwicklung" description="Personalzuwachs 2024 – 2025." />
      <ChartFrame
        title="Headcount nach Funktionsbereichen (FTE)"
        subtitle="Entwicklung der Mitarbeiterzahlen in Dev, Sales, Marketing & Ops"
        sourceLabel="Personalbestand 2025"
      >
        <SimpleChart config={HEADCOUNT.chart as any} />
      </ChartFrame>
      <Card padding="0">
        <Table columns={[{ key: '0', label: 'Rolle / Abteilung' }, { key: '1', label: 'Stärke' }, { key: '2', label: 'Besetzung' }]} rows={HEADCOUNT.rows.map((r: string[]) => ({ 0: r[0], 1: r[1], 2: r[2] }))} />
      </Card>
    </div>
  );
}
