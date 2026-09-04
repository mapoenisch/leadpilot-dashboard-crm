import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { GESELLSCHAFTER } from '@/domain/rechtData';

export function ShareholdersPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Recht & Gründung" title="Gesellschafterliste" description="Beteiligungsverhältnisse der LeadPilot GmbH." />
      <Card padding="0">
        <Table columns={GESELLSCHAFTER.headers.map((h: string, i: number) => ({ key: String(i), label: h }))} rows={GESELLSCHAFTER.rows.map((r: string[]) => ({ 0: r[0], 1: r[1], 2: r[2] }))} />
      </Card>
    </div>
  );
}
