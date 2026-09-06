import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SimpleChart, ChartFrame } from '@/components/ui/Charts';
import { GUV, CHART_ERLOESE, CHART_KOSTEN } from '@/domain/finanzenData';

export function PnLPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Finanzen" title="Gewinn- und Verlustrechnung (GuV)" description="Geprüfte Finanzergebnisse 2024 – 2026." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">GuV 2024–2026</Badge>
          <Badge variant="neutral">Finanzcontrolling</Badge>
        </div>
      </div>

      {/* GuV Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-5)' }}>
        <ChartFrame
          title="Erlösstruktur 2025 (€ 336.000 Gesamtumsatz)"
          subtitle="Zusammensetzung nach MRR, Professional Services und Setup"
          sourceLabel="GuV 2025"
        >
          <SimpleChart config={CHART_ERLOESE} />
        </ChartFrame>

        <ChartFrame
          title="Kostenstruktur GuV FY 2024 vs. FY 2025 (k€)"
          subtitle="OPEX-Vergleich nach operativen Kostenarten"
          sourceLabel="GuV Vergleich"
        >
          <SimpleChart config={CHART_KOSTEN} />
        </ChartFrame>
      </div>

      <Card padding="0" variant="glass" style={{ border: '1px solid var(--color-border)' }}>
        {/* Desktop & Tablet semantic table */}
        <div className="fachbereiche-v2-desktop-table">
          <table className="fachbereiche-v2-table">
            <thead>
              <tr>
                {GUV.headers.map((h: string, idx: number) => (
                  <th key={idx} scope="col">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {GUV.rows.map((r: string[], rIdx: number) => {
                const isHighlight = r[0].includes('Umsatzerlöse') || r[0].includes('EBITDA') || r[0].includes('Jahresüberschuss');
                return (
                  <tr key={rIdx} style={isHighlight ? { background: 'rgba(0, 217, 198, 0.04)' } : {}}>
                    <td style={{ fontWeight: isHighlight ? 700 : 500, color: isHighlight ? 'var(--color-primary)' : 'var(--color-text)' }}>
                      {r[0]}
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{r[1]}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: isHighlight ? 600 : 400 }}>{r[2]}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-primary)' }}>{r[3]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile semantic cards */}
        <div className="fachbereiche-v2-mobile-cards" style={{ padding: 'var(--space-3)' }}>
          {GUV.rows.map((r: string[], rIdx: number) => {
            const isHighlight = r[0].includes('Umsatzerlöse') || r[0].includes('EBITDA') || r[0].includes('Jahresüberschuss');
            return (
              <div key={rIdx} className="fachbereiche-v2-mobile-card" style={isHighlight ? { border: '1px solid var(--color-primary)' } : {}}>
                <div className="fachbereiche-v2-mobile-card-title" style={{ color: isHighlight ? 'var(--color-primary)' : 'var(--color-text)' }}>
                  {r[0]}
                </div>
                <div className="fachbereiche-v2-mobile-card-row">
                  <span className="fachbereiche-v2-mobile-card-label">FY 2024:</span>
                  <span className="fachbereiche-v2-mobile-card-value" style={{ fontFamily: 'var(--font-mono)' }}>{r[1]}</span>
                </div>
                <div className="fachbereiche-v2-mobile-card-row">
                  <span className="fachbereiche-v2-mobile-card-label">FY 2025:</span>
                  <span className="fachbereiche-v2-mobile-card-value" style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{r[2]}</span>
                </div>
                <div className="fachbereiche-v2-mobile-card-row">
                  <span className="fachbereiche-v2-mobile-card-label">Plan 2026:</span>
                  <span className="fachbereiche-v2-mobile-card-value" style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-primary)', fontWeight: 600 }}>{r[3]}</span>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
