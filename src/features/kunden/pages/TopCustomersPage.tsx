import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { TOP10 } from '@/domain/kundenData';

export function TopCustomersPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Kunden" title={TOP10.title} description="Die wichtigsten B2B-Referenzkunden der LeadPilot GmbH." />
      <Card padding="0">
        <Table columns={TOP10.headers.map((h, i) => ({ key: String(i), label: h }))} rows={TOP10.rows.map((r) => ({ 0: r[0], 1: r[1], 2: r[2], 3: r[3], 4: r[4] }))} />
      </Card>
    </div>
  );
}
