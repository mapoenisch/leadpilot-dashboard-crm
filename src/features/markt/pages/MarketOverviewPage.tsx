import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { MARKT } from '@/domain/marktData';

export function MarketOverviewPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Markt & Wettbewerb" title={MARKT.title} description="Marktpotenzial im DACH-Mittelstand." />
      <Card padding="0">
        <Table columns={[{ key: '0', label: 'Markt-Segment' }, { key: '1', label: 'Potenzial & Daten' }]} rows={MARKT.overview.map((o: string[]) => ({ 0: o[0], 1: o[1] }))} />
      </Card>
    </div>
  );
}
