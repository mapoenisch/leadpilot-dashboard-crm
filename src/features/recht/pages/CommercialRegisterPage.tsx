import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { HANDELSREGISTER } from '@/domain/rechtData';

export function CommercialRegisterPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Recht & Gründung" title={HANDELSREGISTER.title} description="Handelsregisterbekanntmachung." />
      <Card padding="0">
        <Table columns={[{ key: '0', label: 'Merkmal' }, { key: '1', label: 'Details' }]} rows={HANDELSREGISTER.details.map((d: string[]) => ({ 0: d[0], 1: d[1] }))} />
      </Card>
    </div>
  );
}
