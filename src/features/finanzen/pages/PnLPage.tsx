import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { SimpleChart, ChartFrame } from '@/components/ui/Charts';
import { GUV, CHART_ERLOESE, CHART_KOSTEN } from '@/domain/finanzenData';

export function PnLPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Finanzen" title="Gewinn- und Verlustrechnung (GuV)" description="Geprüfte Finanzergebnisse 2024 – 2026." />

      {/* GuV Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-5)' }}>
        <ChartFrame
          title="Erlösstruktur 2025 (€ 336.000 Gesamtumsatz)"
          subtitle="Zusammensetzung nach MRR, Professional Services und Setup"
          sourceLabel="GuV 2025"
        >
          <SimpleChart config={CHART_ERLOESE} />
        </ChartFrame>

        <ChartFrame
          title="Kostenstruktur GuV FY 2024 vs. FY 2025 (k€)"
          subtitle="OPEX-Vergleich nach operativen Kostenarten"
          sourceLabel="GuV Vergleich"
        >
          <SimpleChart config={CHART_KOSTEN} />
        </ChartFrame>
      </div>

      <Card padding="0">
        <Table columns={GUV.headers.map((h, i) => ({ key: String(i), label: h }))} rows={GUV.rows.map(r => ({ 0: r[0], 1: r[1], 2: r[2], 3: r[3] }))} />
      </Card>
    </div>
  );
}
