import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { ICP_SPECS } from '@/domain/icpData';

export function IcpPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Kunden" title={ICP_SPECS.title} description="Kriterien für den perfekten Kunden-Fit." />
      <Card featured>
        <h3 style={{ margin: '0 0 12px', color: 'var(--color-primary)', fontFamily: 'var(--font-display)' }}>Firmografische Kriterien</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13.5px' }}>
          {ICP_SPECS.firmografie.map((f) => (
            <div key={f.key} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: '4px' }}>
              <span style={{ color: 'var(--color-text-muted)' }}>{f.key}:</span>
              <strong style={{ color: 'var(--color-text)' }}>{f.value}</strong>
            </div>
          ))}
        </div>
      </Card>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
        <Card>
          <h4 style={{ margin: '0 0 8px', color: 'var(--color-success)' }}>✅ Auslösende Trigger</h4>
          <ul style={{ paddingLeft: '18px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {ICP_SPECS.triggers.map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        </Card>
        <Card>
          <h4 style={{ margin: '0 0 8px', color: 'var(--color-error)' }}>🔴 Ausschlusskriterien (Negative Fit)</h4>
          <ul style={{ paddingLeft: '18px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {ICP_SPECS.exclusion.map((e, i) => <li key={i}>{e}</li>)}
          </ul>
        </Card>
      </div>
    </div>
  );
}
