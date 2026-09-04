import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { SimpleChart, ChartFrame } from '@/components/ui/Charts';
import { SEGMENTE, REGIONEN, CHART_SEGMENT } from '@/domain/kundenData';

export function SegmentsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Kunden" title={SEGMENTE.title} description="Branchen und Kundensegmente im Fokus." />

      {/* Segment Chart */}
      <ChartFrame
        title="ARR nach Kundensegment"
        subtitle="Umsatzverteilung nach Industrie- und Dienstleistungssektoren"
        sourceLabel="Kundenanalyse 2025"
      >
        <SimpleChart config={CHART_SEGMENT} />
      </ChartFrame>

      <Card padding="0">
        <Table columns={[{ key: 'branche', label: 'Branche' }, { key: 'anteil', label: 'Anteil' }, { key: 'charakter', label: 'Charakteristik' }]} rows={SEGMENTE.rows} />
      </Card>

      {/* Regional Distribution */}
      <Card padding="0">
        <div style={{ padding: 'var(--space-4) var(--space-5)', borderBottom: '1px solid var(--color-border-soft)' }}>
          <h4 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '15px', color: 'var(--color-text)' }}>{REGIONEN.title}</h4>
        </div>
        <Table
          columns={[
            { key: 'region', label: 'Region / Land' },
            { key: 'kunden', label: 'Kunden' },
            { key: 'share', label: 'Anteil' },
            { key: 'status', label: 'Status' }
          ]}
          rows={REGIONEN.rows}
        />
      </Card>
    </div>
  );
}
