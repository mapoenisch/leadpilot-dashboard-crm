import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { VALUE } from '@/domain/unternehmenData';

export function ValuePropositionPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Unternehmen" title={VALUE.title} description="Kernvorteile und Markenversprechen." />
      <Card featured>
        <blockquote style={{ fontSize: '16px', fontWeight: 600, color: 'var(--color-primary)', fontStyle: 'italic', margin: 0 }}>
          {VALUE.heroStatement}
        </blockquote>
      </Card>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
        {VALUE.coreBenefits.map((b) => (
          <Card key={b.title}>
            <h4 style={{ margin: '0 0 8px', color: 'var(--color-text)', fontFamily: 'var(--font-display)' }}>{b.title}</h4>
            <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '13.5px' }}>{b.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
