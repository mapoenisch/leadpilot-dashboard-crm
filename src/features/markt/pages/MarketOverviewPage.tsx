import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { MARKT } from '@/domain/marktData';

export function MarketOverviewPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Markt & Wettbewerb" title={MARKT.title} description="Marktpotenzial im DACH-Mittelstand." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">DACH B2B</Badge>
          <Badge variant="neutral">Marktanalyse 2025</Badge>
        </div>
      </div>

      <Card padding="0" variant="glass" style={{ border: '1px solid var(--color-border)' }}>
        {/* Desktop & Tablet semantic table */}
        <div className="fachbereiche-v2-desktop-table">
          <table className="fachbereiche-v2-table">
            <thead>
              <tr>
                <th scope="col" style={{ width: '35%' }}>Markt-Segment</th>
                <th scope="col">Potenzial & Daten</th>
              </tr>
            </thead>
            <tbody>
              {MARKT.overview.map((o: string[], idx: number) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{o[0]}</td>
                  <td style={{ color: 'var(--color-text)' }}>{o[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile semantic card list */}
        <div className="fachbereiche-v2-mobile-cards" style={{ padding: 'var(--space-3)' }}>
          {MARKT.overview.map((o: string[], idx: number) => (
            <div key={idx} className="fachbereiche-v2-mobile-card">
              <div className="fachbereiche-v2-mobile-card-title" style={{ color: 'var(--color-primary)' }}>
                {o[0]}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--color-text)', lineHeight: 1.4 }}>
                {o[1]}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
