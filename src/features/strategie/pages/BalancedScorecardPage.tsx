import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { BSC } from '@/domain/strategieData';

export function BalancedScorecardPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Strategie" title={BSC.title} description="Ausgewogene Steuerungskennzahlen." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-4)' }}>
        {BSC.perspectives.map((p: { name: string; kpis: string }) => (
          <Card key={p.name}>
            <h4 style={{ margin: '0 0 8px', color: 'var(--color-primary)' }}>{p.name} Perspektive</h4>
            <p style={{ margin: 0, color: 'var(--color-text)', fontSize: '13.5px' }}>{p.kpis}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
