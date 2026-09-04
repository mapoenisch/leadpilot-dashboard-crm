import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { SimpleChart, ChartFrame } from '@/components/ui/Charts';
import { WETTBEWERB, CHART_WETTBEWERB } from '@/domain/marktData';

export function CompetitionPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Markt & Wettbewerb" title={WETTBEWERB.title} description="Vergleich führender B2B CRM & Lead-Systeme." />

      {/* Wettbewerb Chart */}
      <ChartFrame
        title="Marktanteile Cloud-CRM Europa / DACH (%)"
        subtitle="Verteilung der Marktanteile im B2B-Mittelstand"
        sourceLabel="Marktanalyse 2025"
      >
        <SimpleChart config={CHART_WETTBEWERB} />
      </ChartFrame>

      <Card padding="0">
        <Table
          columns={WETTBEWERB.headers.map((h: string, i: number) => ({ key: String(i), label: h }))}
          rows={WETTBEWERB.rows.map((r: string[]) => ({ 0: r[0], 1: r[1], 2: r[2], 3: r[3], 4: r[4] }))}
        />
      </Card>
    </div>
  );
}
