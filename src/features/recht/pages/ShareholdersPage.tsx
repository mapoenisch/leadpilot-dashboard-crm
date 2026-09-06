import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { GESELLSCHAFTER } from '@/domain/rechtData';

export function ShareholdersPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Recht & Gründung" title="Gesellschafterliste" description="Beteiligungsverhältnisse der LeadPilot GmbH." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">Gesellschafterliste</Badge>
          <Badge variant="neutral">Stammkapital 25.000 €</Badge>
        </div>
      </div>

      <Card padding="0" variant="glass" style={{ border: '1px solid var(--color-border)' }}>
        {/* Desktop & Tablet semantic table */}
        <div className="fachbereiche-v2-desktop-table">
          <table className="fachbereiche-v2-table">
            <thead>
              <tr>
                {GESELLSCHAFTER.headers.map((h: string, idx: number) => (
                  <th key={idx} scope="col">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {GESELLSCHAFTER.rows.map((r: string[], idx: number) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{r[0]}</td>
                  <td style={{ fontFamily: 'var(--font-mono)' }}>{r[1]}</td>
                  <td><Badge variant="cyan">{r[2]}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile semantic cards */}
        <div className="fachbereiche-v2-mobile-cards" style={{ padding: 'var(--space-3)' }}>
          {GESELLSCHAFTER.rows.map((r: string[], idx: number) => (
            <div key={idx} className="fachbereiche-v2-mobile-card">
              <div className="fachbereiche-v2-mobile-card-header">
                <div className="fachbereiche-v2-mobile-card-title">{r[0]}</div>
                <Badge variant="cyan">{r[2]}</Badge>
              </div>
              <div className="fachbereiche-v2-mobile-card-row">
                <span className="fachbereiche-v2-mobile-card-label">Geschäftsanteile:</span>
                <span className="fachbereiche-v2-mobile-card-value" style={{ fontFamily: 'var(--font-mono)' }}>{r[1]}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
