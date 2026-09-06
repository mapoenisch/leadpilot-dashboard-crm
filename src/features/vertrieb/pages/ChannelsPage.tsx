import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SimpleChart, ChartFrame } from '@/components/ui/Charts';
import { KANAELE } from '@/domain/vertriebData';

export function ChannelsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Vertrieb & Marketing" title="Kanalperformance & CAC-Index" description="Analyse aller Akquisitionskanäle." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">Akquisitionskanäle</Badge>
          <Badge variant="neutral">Vertriebscontrolling 2025</Badge>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-5)' }}>
        <ChartFrame
          title="Kanalverteilung (% Neukunden)"
          subtitle="Anteil der Kundenakquise nach Kanal"
          sourceLabel="Vertriebsanalyse 2025"
        >
          <SimpleChart config={KANAELE.chartKanal as any} />
        </ChartFrame>

        <ChartFrame
          title="CAC nach Kanal (€)"
          subtitle="Customer Acquisition Cost je Akquisitionskanal"
          sourceLabel="Vertriebscontrolling"
        >
          <SimpleChart config={KANAELE.chartRoi as any} />
        </ChartFrame>
      </div>

      <Card padding="0" variant="glass" style={{ border: '1px solid var(--color-border)' }}>
        {/* Desktop & Tablet semantic table */}
        <div className="fachbereiche-v2-desktop-table">
          <table className="fachbereiche-v2-table">
            <thead>
              <tr>
                {KANAELE.headers.map((h: string, idx: number) => (
                  <th key={idx} scope="col">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {KANAELE.rows.map((r: string[], rIdx: number) => (
                <tr key={rIdx}>
                  <td style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{r[0]}</td>
                  <td>{r[1]}</td>
                  <td>{r[2]}</td>
                  <td><Badge variant="cyan">{r[3]}</Badge></td>
                  <td>{r[4]}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{r[5]}</td>
                  <td><Badge variant={parseFloat(r[6]) >= 3.0 ? 'mint' : 'neutral'}>{r[6]}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile semantic cards */}
        <div className="fachbereiche-v2-mobile-cards" style={{ padding: 'var(--space-3)' }}>
          {KANAELE.rows.map((r: string[], rIdx: number) => (
            <div key={rIdx} className="fachbereiche-v2-mobile-card">
              <div className="fachbereiche-v2-mobile-card-header">
                <div className="fachbereiche-v2-mobile-card-title">{r[0]}</div>
                <Badge variant={parseFloat(r[6]) >= 3.0 ? 'mint' : 'neutral'}>ROI {r[6]}</Badge>
              </div>
              <div className="fachbereiche-v2-mobile-card-row">
                <span className="fachbereiche-v2-mobile-card-label">Leads / Neukunden:</span>
                <span className="fachbereiche-v2-mobile-card-value">{r[1]} Leads → {r[2]} Kunden</span>
              </div>
              <div className="fachbereiche-v2-mobile-card-row">
                <span className="fachbereiche-v2-mobile-card-label">Conversion:</span>
                <span className="fachbereiche-v2-mobile-card-value"><Badge variant="cyan">{r[3]}</Badge></span>
              </div>
              <div className="fachbereiche-v2-mobile-card-row">
                <span className="fachbereiche-v2-mobile-card-label">Spend / CAC:</span>
                <span className="fachbereiche-v2-mobile-card-value" style={{ fontFamily: 'var(--font-mono)' }}>{r[4]} / {r[5]}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
