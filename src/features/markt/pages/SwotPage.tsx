import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SWOT } from '@/domain/marktData';

export function SwotPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Markt & Wettbewerb" title={SWOT.title} description="Stärken, Schwächen, Chancen und Risiken." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">Strategische Positionierung</Badge>
          <Badge variant="neutral">4 Dimensionen</Badge>
        </div>
      </div>

      <div className="fachbereiche-v2-grid-2">
        <Card variant="glass" style={{ border: '1px solid var(--color-border)', borderLeft: '4px solid var(--color-primary)' }}>
          <h3 style={{ margin: '0 0 12px', color: 'var(--color-primary)', fontFamily: 'var(--font-display)', fontSize: '18px' }}>💪 Stärken (Strengths)</h3>
          <ul style={{ paddingLeft: '18px', fontSize: '13.5px', display: 'flex', flexDirection: 'column', gap: '6px', color: 'var(--color-text)' }}>
            {SWOT.strengths.map((s: string, i: number) => <li key={i}>{s}</li>)}
          </ul>
        </Card>
        <Card variant="glass" style={{ border: '1px solid var(--color-border)', borderLeft: '4px solid var(--color-error)' }}>
          <h3 style={{ margin: '0 0 12px', color: 'var(--color-error)', fontFamily: 'var(--font-display)', fontSize: '18px' }}>⚠️ Schwächen (Weaknesses)</h3>
          <ul style={{ paddingLeft: '18px', fontSize: '13.5px', display: 'flex', flexDirection: 'column', gap: '6px', color: 'var(--color-text)' }}>
            {SWOT.weaknesses.map((w: string, i: number) => <li key={i}>{w}</li>)}
          </ul>
        </Card>
        <Card variant="glass" style={{ border: '1px solid var(--color-border)', borderLeft: '4px solid var(--color-accent)' }}>
          <h3 style={{ margin: '0 0 12px', color: 'var(--color-accent)', fontFamily: 'var(--font-display)', fontSize: '18px' }}>🚀 Chancen (Opportunities)</h3>
          <ul style={{ paddingLeft: '18px', fontSize: '13.5px', display: 'flex', flexDirection: 'column', gap: '6px', color: 'var(--color-text)' }}>
            {SWOT.opportunities.map((o: string, i: number) => <li key={i}>{o}</li>)}
          </ul>
        </Card>
        <Card variant="glass" style={{ border: '1px solid var(--color-border)', borderLeft: '4px solid var(--color-text-muted)' }}>
          <h3 style={{ margin: '0 0 12px', color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)', fontSize: '18px' }}>🛡️ Risiken (Threats)</h3>
          <ul style={{ paddingLeft: '18px', fontSize: '13.5px', display: 'flex', flexDirection: 'column', gap: '6px', color: 'var(--color-text)' }}>
            {SWOT.threats.map((t: string, i: number) => <li key={i}>{t}</li>)}
          </ul>
        </Card>
      </div>
    </div>
  );
}
