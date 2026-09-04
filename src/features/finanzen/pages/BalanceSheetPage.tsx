import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { BILANZ } from '@/domain/finanzenData';

export function BalanceSheetPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Finanzen" title="Bilanz 2025" description="Aktiva und Passiva der LeadPilot GmbH." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-5)' }}>
        <Card padding="0">
          <div style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--color-border-soft)' }}>
            <h3 style={{ margin: 0, color: 'var(--color-primary)' }}>AKTIVA</h3>
          </div>
          <Table columns={[{ key: '0', label: 'Position' }, { key: '1', label: 'Betrag' }]} rows={BILANZ.aktiva.map(r => ({ 0: r[0], 1: r[1] }))} />
        </Card>
        <Card padding="0">
          <div style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--color-border-soft)' }}>
            <h3 style={{ margin: 0, color: 'var(--color-accent)' }}>PASSIVA</h3>
          </div>
          <Table columns={[{ key: '0', label: 'Position' }, { key: '1', label: 'Betrag' }]} rows={BILANZ.passiva.map(r => ({ 0: r[0], 1: r[1] }))} />
        </Card>
      </div>
    </div>
  );
}
