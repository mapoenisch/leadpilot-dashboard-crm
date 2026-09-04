import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { BUYER_PERSONA_VOLKER } from '@/domain/personaData';

export function PersonaPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Kunden" title={`Buyer Persona „${BUYER_PERSONA_VOLKER.name}"`} description="Entscheiderprofil im B2B-Mittelstand." />
      <Card featured style={{ borderLeft: '4px solid var(--color-accent)' }}>
        <h3 style={{ margin: '0 0 8px', color: 'var(--color-accent)', fontFamily: 'var(--font-display)' }}>
          {BUYER_PERSONA_VOLKER.name} ({BUYER_PERSONA_VOLKER.age} J. · {BUYER_PERSONA_VOLKER.role})
        </h3>
        <blockquote style={{ fontStyle: 'italic', color: 'var(--color-primary)', fontSize: '14px', background: 'var(--color-primary-soft)', padding: '12px', borderRadius: 'var(--radius-md)', margin: '12px 0 16px' }}>
          {BUYER_PERSONA_VOLKER.quote}
        </blockquote>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', fontSize: '13.5px' }}>
          <div>
            <strong style={{ color: 'var(--color-text)', display: 'block', marginBottom: '6px' }}>Ziele:</strong>
            <ul style={{ paddingLeft: '18px', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {BUYER_PERSONA_VOLKER.goals.map((g, i) => <li key={i}>{g}</li>)}
            </ul>
          </div>
          <div>
            <strong style={{ color: 'var(--color-text)', display: 'block', marginBottom: '6px' }}>Schmerzpunkte (Pain Points):</strong>
            <ul style={{ paddingLeft: '18px', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {BUYER_PERSONA_VOLKER.painPoints.map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
