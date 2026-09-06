import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SATZUNG } from '@/domain/rechtData';

export function ArticlesPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Recht & Gründung" title={SATZUNG.title} description="Gesellschaftsvertrag Auszug." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">Gesellschaftsvertrag</Badge>
          <Badge variant="neutral">Satzungsauszug</Badge>
        </div>
      </div>

      <Card padding="0" variant="glass" style={{ border: '1px solid var(--color-border)' }}>
        {/* Desktop & Tablet semantic table */}
        <div className="fachbereiche-v2-desktop-table">
          <table className="fachbereiche-v2-table">
            <thead>
              <tr>
                <th scope="col" style={{ width: '25%' }}>Paragraph</th>
                <th scope="col">Inhalt & Regelung</th>
              </tr>
            </thead>
            <tbody>
              {SATZUNG.sections.map((s: string[], idx: number) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{s[0]}</td>
                  <td style={{ color: 'var(--color-text)', lineHeight: 1.5 }}>{s[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile semantic cards */}
        <div className="fachbereiche-v2-mobile-cards" style={{ padding: 'var(--space-3)' }}>
          {SATZUNG.sections.map((s: string[], idx: number) => (
            <div key={idx} className="fachbereiche-v2-mobile-card">
              <div className="fachbereiche-v2-mobile-card-title" style={{ color: 'var(--color-primary)' }}>
                {s[0]}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--color-text)', lineHeight: 1.4 }}>
                {s[1]}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
