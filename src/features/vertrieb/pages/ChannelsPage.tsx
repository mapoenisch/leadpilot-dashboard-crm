import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { SimpleChart, ChartFrame } from '@/components/ui/Charts';
import { KANAELE } from '@/domain/vertriebData';

export function ChannelsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Vertrieb & Marketing" title="Kanalperformance & CAC-Index" description="Analyse aller Akquisitionskanäle." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-5)' }}>
        <ChartFrame
          title="Kanalverteilung (% Neukunden)"
          subtitle="Anteil der Kundenakquise nach Kanal"
          sourceLabel="Vertriebsanalyse 2025"
        >
          <SimpleChart config={KANAELE.chartKanal as any} />
        </ChartFrame>

        <ChartFrame
          title="CAC nach Kanal (€)"
          subtitle="Customer Acquisition Cost je Akquisitionskanal"
          sourceLabel="Vertriebscontrolling"
        >
          <SimpleChart config={KANAELE.chartRoi as any} />
        </ChartFrame>
      </div>
      <Card padding="0">
        <Table columns={KANAELE.headers.map((h, i) => ({ key: String(i), label: h }))} rows={KANAELE.rows.map(r => ({ 0: r[0], 1: r[1], 2: r[2], 3: r[3], 4: r[4], 5: r[5], 6: r[6] }))} />
      </Card>
    </div>
  );
}
