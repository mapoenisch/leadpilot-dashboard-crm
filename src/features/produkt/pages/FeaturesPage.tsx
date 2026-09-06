import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { FUNKTION } from '@/domain/produktData';

export function FeaturesPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Produkt" title={FUNKTION.title} description="Die Kernmodule der LeadPilot Plattform." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">Kernmodule</Badge>
          <Badge variant="neutral">{FUNKTION.modules.length} Module</Badge>
        </div>
      </div>

      <div className="fachbereiche-v2-grid-2">
        {FUNKTION.modules.map((m) => (
          <Card key={m.name} variant="glass" style={{ border: '1px solid var(--color-border)' }}>
            <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--font-display)', color: 'var(--color-primary)', fontSize: '18px' }}>{m.name}</h3>
            <p style={{ margin: 0, color: 'var(--color-text)', fontSize: '14px', lineHeight: 1.5 }}>{m.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
