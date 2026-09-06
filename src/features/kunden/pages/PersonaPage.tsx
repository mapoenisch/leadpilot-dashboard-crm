import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { BUYER_PERSONA_VOLKER } from '@/domain/personaData';

export function PersonaPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Kunden" title={`Buyer Persona „${BUYER_PERSONA_VOLKER.name}“`} description="Entscheiderprofil im B2B-Mittelstand." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">Entscheiderprofil</Badge>
          <Badge variant="neutral">{BUYER_PERSONA_VOLKER.role}</Badge>
        </div>
      </div>

      <Card variant="glass" style={{ border: '1px solid var(--color-border)', borderLeft: '4px solid var(--color-primary)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
          <h3 style={{ margin: 0, color: 'var(--color-primary)', fontFamily: 'var(--font-display)', fontSize: '20px' }}>
            {BUYER_PERSONA_VOLKER.name}
          </h3>
          <Badge variant="neutral">{BUYER_PERSONA_VOLKER.age} Jahre · {BUYER_PERSONA_VOLKER.role}</Badge>
        </div>

        <blockquote style={{ fontStyle: 'italic', color: 'var(--color-primary)', fontSize: '14px', background: 'var(--color-primary-soft)', padding: '12px 16px', borderRadius: 'var(--radius-md)', margin: '16px 0', border: '1px solid rgba(0, 217, 198, 0.15)' }}>
          „{BUYER_PERSONA_VOLKER.quote}“
        </blockquote>

        <div className="fachbereiche-v2-grid-2" style={{ marginTop: 'var(--space-4)' }}>
          <div style={{ background: 'var(--color-bg-deep)', padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-soft)' }}>
            <strong style={{ color: 'var(--color-primary)', display: 'block', marginBottom: '8px', fontSize: '14px' }}>🎯 Ziele:</strong>
            <ul style={{ paddingLeft: '18px', color: 'var(--color-text)', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', margin: 0 }}>
              {BUYER_PERSONA_VOLKER.goals.map((g, i) => <li key={i}>{g}</li>)}
            </ul>
          </div>
          <div style={{ background: 'var(--color-bg-deep)', padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border-soft)' }}>
            <strong style={{ color: 'var(--color-accent)', display: 'block', marginBottom: '8px', fontSize: '14px' }}>⚡ Schmerzpunkte (Pain Points):</strong>
            <ul style={{ paddingLeft: '18px', color: 'var(--color-text)', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px', margin: 0 }}>
              {BUYER_PERSONA_VOLKER.painPoints.map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
