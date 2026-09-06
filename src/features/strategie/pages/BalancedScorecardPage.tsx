import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { BSC } from '@/domain/strategieData';

export function BalancedScorecardPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Strategie" title={BSC.title} description="Ausgewogene Steuerungskennzahlen." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">Balanced Scorecard</Badge>
          <Badge variant="neutral">4 Perspektiven</Badge>
        </div>
      </div>

      <div className="fachbereiche-v2-grid-2">
        {BSC.perspectives.map((p: { name: string; kpis: string }) => (
          <Card key={p.name} variant="glass" style={{ border: '1px solid var(--color-border)', borderTop: '3px solid var(--color-primary)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <h4 style={{ margin: 0, color: 'var(--color-primary)', fontSize: '16px', fontFamily: 'var(--font-display)' }}>
                {p.name} Perspektive
              </h4>
              <Badge variant="neutral">Steuerung</Badge>
            </div>
            <p style={{ margin: 0, color: 'var(--color-text)', fontSize: '13.5px', lineHeight: 1.5 }}>
              {p.kpis}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}
