import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SimpleChart, ChartFrame } from '@/components/ui/Charts';
import { SEGMENTE, REGIONEN, CHART_SEGMENT } from '@/domain/kundenData';

export function SegmentsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Kunden" title={SEGMENTE.title} description="Branchen und Kundensegmente im Fokus." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">Kundensegmente</Badge>
          <Badge variant="neutral">Kundenanalyse 2025</Badge>
        </div>
      </div>

      {/* Segment Chart */}
      <ChartFrame
        title="ARR nach Kundensegment"
        subtitle="Umsatzverteilung nach Industrie- und Dienstleistungssektoren"
        sourceLabel="Kundenanalyse 2025"
      >
        <SimpleChart config={CHART_SEGMENT} />
      </ChartFrame>

      {/* Branchensegmente */}
      <Card padding="0" variant="glass" style={{ border: '1px solid var(--color-border)' }}>
        <div style={{ padding: 'var(--space-4) var(--space-5)', borderBottom: '1px solid var(--color-border-soft)' }}>
          <h4 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '15px', color: 'var(--color-text)' }}>Branchenverteilung</h4>
        </div>
        <div className="fachbereiche-v2-desktop-table">
          <table className="fachbereiche-v2-table">
            <thead>
              <tr>
                <th scope="col" style={{ width: '30%' }}>Branche</th>
                <th scope="col" style={{ width: '20%' }}>Anteil</th>
                <th scope="col">Charakteristik</th>
              </tr>
            </thead>
            <tbody>
              {SEGMENTE.rows.map((row: { branche: string; anteil: string; charakter: string }, idx: number) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 600, color: 'var(--color-text)' }}>{row.branche}</td>
                  <td><Badge variant="cyan">{row.anteil}</Badge></td>
                  <td style={{ color: 'var(--color-text-muted)' }}>{row.charakter}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="fachbereiche-v2-mobile-cards" style={{ padding: 'var(--space-3)' }}>
          {SEGMENTE.rows.map((row: { branche: string; anteil: string; charakter: string }, idx: number) => (
            <div key={idx} className="fachbereiche-v2-mobile-card">
              <div className="fachbereiche-v2-mobile-card-header">
                <div className="fachbereiche-v2-mobile-card-title">{row.branche}</div>
                <Badge variant="cyan">{row.anteil}</Badge>
              </div>
              <div style={{ fontSize: '12.5px', color: 'var(--color-text-muted)', lineHeight: 1.4 }}>
                {row.charakter}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Regionale Verteilung */}
      <Card padding="0" variant="glass" style={{ border: '1px solid var(--color-border)' }}>
        <div style={{ padding: 'var(--space-4) var(--space-5)', borderBottom: '1px solid var(--color-border-soft)' }}>
          <h4 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '15px', color: 'var(--color-text)' }}>{REGIONEN.title}</h4>
        </div>
        <div className="fachbereiche-v2-desktop-table">
          <table className="fachbereiche-v2-table">
            <thead>
              <tr>
                <th scope="col">Region / Land</th>
                <th scope="col">Kunden</th>
                <th scope="col">Anteil</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {REGIONEN.rows.map((row, idx: number) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 600, color: 'var(--color-text)' }}>{row.region}</td>
                  <td>{row.kunden}</td>
                  <td><Badge variant="neutral">{row.share}</Badge></td>
                  <td><Badge variant={row.status.includes('Kern') ? 'mint' : 'cyan'}>{row.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="fachbereiche-v2-mobile-cards" style={{ padding: 'var(--space-3)' }}>
          {REGIONEN.rows.map((row, idx: number) => (
            <div key={idx} className="fachbereiche-v2-mobile-card">
              <div className="fachbereiche-v2-mobile-card-header">
                <div className="fachbereiche-v2-mobile-card-title">{row.region}</div>
                <Badge variant={row.status.includes('Kern') ? 'mint' : 'cyan'}>{row.status}</Badge>
              </div>
              <div className="fachbereiche-v2-mobile-card-row">
                <span className="fachbereiche-v2-mobile-card-label">Kundenanzahl:</span>
                <span className="fachbereiche-v2-mobile-card-value">{row.kunden}</span>
              </div>
              <div className="fachbereiche-v2-mobile-card-row">
                <span className="fachbereiche-v2-mobile-card-label">Anteil:</span>
                <span className="fachbereiche-v2-mobile-card-value">{row.share}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
