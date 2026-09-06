import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { STANDORT } from '@/domain/unternehmenData';

export function LocationPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Unternehmen" title={STANDORT.title} description={STANDORT.address} />
      <Card padding="0">
        <Table columns={[{ key: '0', label: 'Merkmal' }, { key: '1', label: 'Details' }]} rows={STANDORT.details.map(d => ({ 0: d[0], 1: d[1] }))} />
      </Card>
    </div>
  );
}
