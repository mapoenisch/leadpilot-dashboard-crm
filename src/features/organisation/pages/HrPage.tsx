import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { HR } from '@/domain/organisationData';

export function HrPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Organisation" title="HR-Kennzahlen" description="Mitarbeiterzufriedenheit und Bindung." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 'var(--space-4)' }}>
        {HR.metrics.map((m: { label: string; val: string }) => (
          <Card key={m.label}>
            <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{m.label}</div>
            <div style={{ fontSize: '20px', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-primary)', marginTop: '4px' }}>{m.val}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}
