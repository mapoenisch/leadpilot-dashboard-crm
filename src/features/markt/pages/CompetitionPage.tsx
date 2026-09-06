import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SimpleChart, ChartFrame } from '@/components/ui/Charts';
import { WETTBEWERB, CHART_WETTBEWERB } from '@/domain/marktData';

export function CompetitionPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Markt & Wettbewerb" title={WETTBEWERB.title} description="Vergleich führender B2B CRM & Lead-Systeme." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">Wettbewerb DACH</Badge>
          <Badge variant="neutral">{WETTBEWERB.rows.length} Plattformen</Badge>
        </div>
      </div>

      {/* Wettbewerb Chart */}
      <ChartFrame
        title="Marktanteile Cloud-CRM Europa / DACH (%)"
        subtitle="Verteilung der Marktanteile im B2B-Mittelstand"
        sourceLabel="Marktanalyse 2025"
      >
        <SimpleChart config={CHART_WETTBEWERB} />
      </ChartFrame>

      <Card padding="0" variant="glass" style={{ border: '1px solid var(--color-border)' }}>
        {/* Desktop & Tablet semantic table */}
        <div className="fachbereiche-v2-desktop-table">
          <table className="fachbereiche-v2-table">
            <thead>
              <tr>
                {WETTBEWERB.headers.map((h: string, idx: number) => (
                  <th key={idx} scope="col">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {WETTBEWERB.rows.map((r: string[], rIdx: number) => (
                <tr key={rIdx}>
                  <td style={{ fontWeight: 600, color: rIdx === 0 ? 'var(--color-primary)' : 'var(--color-text)' }}>{r[0]}</td>
                  <td>{r[1]}</td>
                  <td>{r[2]}</td>
                  <td><Badge variant={rIdx === 0 ? 'mint' : 'neutral'}>{r[3]}</Badge></td>
                  <td style={{ color: rIdx === 0 ? 'var(--color-primary)' : 'var(--color-text-muted)' }}>{r[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile semantic cards */}
        <div className="fachbereiche-v2-mobile-cards" style={{ padding: 'var(--space-3)' }}>
          {WETTBEWERB.rows.map((r: string[], rIdx: number) => (
            <div key={rIdx} className="fachbereiche-v2-mobile-card" style={rIdx === 0 ? { border: '1px solid var(--color-primary)' } : {}}>
              <div className="fachbereiche-v2-mobile-card-header">
                <div className="fachbereiche-v2-mobile-card-title" style={{ color: rIdx === 0 ? 'var(--color-primary)' : 'var(--color-text)' }}>
                  {r[0]}
                </div>
                <Badge variant={rIdx === 0 ? 'mint' : 'neutral'}>{r[3]}</Badge>
              </div>
              <div className="fachbereiche-v2-mobile-card-row">
                <span className="fachbereiche-v2-mobile-card-label">Fokus:</span>
                <span className="fachbereiche-v2-mobile-card-value">{r[1]}</span>
              </div>
              <div className="fachbereiche-v2-mobile-card-row">
                <span className="fachbereiche-v2-mobile-card-label">Zielgruppe:</span>
                <span className="fachbereiche-v2-mobile-card-value">{r[2]}</span>
              </div>
              <div className="fachbereiche-v2-mobile-card-row" style={{ marginTop: '4px', paddingTop: '4px', borderTop: '1px solid var(--color-border-soft)' }}>
                <span className="fachbereiche-v2-mobile-card-label">USP / Abgrenzung:</span>
                <span className="fachbereiche-v2-mobile-card-value" style={{ color: rIdx === 0 ? 'var(--color-primary)' : 'inherit' }}>{r[4]}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
