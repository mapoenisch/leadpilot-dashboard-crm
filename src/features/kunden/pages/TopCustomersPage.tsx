import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { TOP10 } from '@/domain/kundenData';

export function TopCustomersPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Kunden" title={TOP10.title} description="Die wichtigsten B2B-Referenzkunden der LeadPilot GmbH." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">B2B Key Accounts</Badge>
          <Badge variant="neutral">{TOP10.rows.length} Referenzkunden</Badge>
        </div>
      </div>

      <Card padding="0" variant="glass" style={{ border: '1px solid var(--color-border)' }}>
        {/* Desktop & Tablet semantic table */}
        <div className="fachbereiche-v2-desktop-table">
          <table className="fachbereiche-v2-table">
            <thead>
              <tr>
                {TOP10.headers.map((h: string, idx: number) => (
                  <th key={idx} scope="col">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TOP10.rows.map((r: string[], rIdx: number) => (
                <tr key={rIdx}>
                  <td style={{ fontWeight: 600, color: 'var(--color-text)' }}>{r[0]}</td>
                  <td>{r[1]}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--color-primary)' }}>{r[2]}</td>
                  <td><Badge variant="cyan">{r[3]}</Badge></td>
                  <td><Badge variant={r[4].includes('Aktiv') ? 'mint' : 'neutral'}>{r[4]}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile semantic cards */}
        <div className="fachbereiche-v2-mobile-cards" style={{ padding: 'var(--space-3)' }}>
          {TOP10.rows.map((r: string[], rIdx: number) => (
            <div key={rIdx} className="fachbereiche-v2-mobile-card">
              <div className="fachbereiche-v2-mobile-card-header">
                <div>
                  <div className="fachbereiche-v2-mobile-card-title">{r[0]}</div>
                  <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>{r[1]}</div>
                </div>
                <Badge variant={r[4].includes('Aktiv') ? 'mint' : 'neutral'}>{r[4]}</Badge>
              </div>
              <div className="fachbereiche-v2-mobile-card-row">
                <span className="fachbereiche-v2-mobile-card-label">ARR 2025:</span>
                <span className="fachbereiche-v2-mobile-card-value" style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--color-primary)' }}>{r[2]}</span>
              </div>
              <div className="fachbereiche-v2-mobile-card-row">
                <span className="fachbereiche-v2-mobile-card-label">Tarif-Tier:</span>
                <span className="fachbereiche-v2-mobile-card-value">{r[3]}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
