import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { FUNKTION } from '@/domain/produktData';

export function FeaturesPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Produkt" title={FUNKTION.title} description="Die Kernmodule der LeadPilot Plattform." />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
        {FUNKTION.modules.map((m) => (
          <Card key={m.name} featured>
            <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--font-display)', color: 'var(--color-primary)' }}>{m.name}</h3>
            <p style={{ margin: 0, color: 'var(--color-text)', fontSize: '14px', lineHeight: 1.5 }}>{m.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
