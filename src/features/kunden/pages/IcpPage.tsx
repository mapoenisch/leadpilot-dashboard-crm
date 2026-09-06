import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ICP_SPECS } from '@/domain/icpData';

export function IcpPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Kunden" title={ICP_SPECS.title} description="Kriterien für den perfekten Kunden-Fit." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">Ideal Customer Profile</Badge>
          <Badge variant="neutral">DACH B2B</Badge>
        </div>
      </div>

      <Card variant="glass" style={{ border: '1px solid var(--color-border)' }}>
        <h3 style={{ margin: '0 0 12px', color: 'var(--color-primary)', fontFamily: 'var(--font-display)', fontSize: '18px' }}>Firmografische Kriterien</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13.5px' }}>
          {ICP_SPECS.firmografie.map((f) => (
            <div key={f.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 'var(--space-2)', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: '6px' }}>
              <span style={{ color: 'var(--color-text-muted)', fontSize: '12.5px' }}>{f.key}:</span>
              <strong style={{ color: 'var(--color-text)', textAlign: 'right' }}>{f.value}</strong>
            </div>
          ))}
        </div>
      </Card>

      <div className="fachbereiche-v2-grid-2">
        <Card variant="glass" style={{ border: '1px solid var(--color-border)', borderLeft: '4px solid var(--color-mint)' }}>
          <h4 style={{ margin: '0 0 8px', color: 'var(--color-mint)', fontSize: '15px' }}>✅ Auslösende Trigger</h4>
          <ul style={{ paddingLeft: '18px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '6px', color: 'var(--color-text)' }}>
            {ICP_SPECS.triggers.map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        </Card>
        <Card variant="glass" style={{ border: '1px solid var(--color-border)', borderLeft: '4px solid var(--color-error)' }}>
          <h4 style={{ margin: '0 0 8px', color: 'var(--color-error)', fontSize: '15px' }}>🔴 Ausschlusskriterien (Negative Fit)</h4>
          <ul style={{ paddingLeft: '18px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '6px', color: 'var(--color-text)' }}>
            {ICP_SPECS.exclusion.map((e, i) => <li key={i}>{e}</li>)}
          </ul>
        </Card>
      </div>
    </div>
  );
}
