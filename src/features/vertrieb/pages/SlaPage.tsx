import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { SLA } from '@/domain/vertriebData';

export function SlaPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Vertrieb & Marketing" title="SLA Marketing & Sales" description={SLA.handoff.title} />
      <Card padding="0">
        <Table columns={SLA.handoff.headers.map((h, i) => ({ key: String(i), label: h }))} rows={SLA.handoff.rows.map(r => ({ 0: r[0], 1: r[1] }))} />
      </Card>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-5)' }}>
        <Card style={{ borderLeft: '4px solid var(--color-primary)' }}>
          <h4 style={{ margin: '0 0 10px', color: 'var(--color-primary)' }}>Marketing Pflichten</h4>
          <ul style={{ paddingLeft: '18px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {SLA.marketing.map((m, i) => <li key={i}>{m}</li>)}
          </ul>
        </Card>
        <Card style={{ borderLeft: '4px solid var(--color-accent)' }}>
          <h4 style={{ margin: '0 0 10px', color: 'var(--color-accent)' }}>Sales Pflichten</h4>
          <ul style={{ paddingLeft: '18px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {SLA.sales.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </Card>
      </div>
    </div>
  );
}
