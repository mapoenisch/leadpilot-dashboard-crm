import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';
import { SimpleChart, ChartFrame } from '../../components/ui/Charts';
import { MARKT, WETTBEWERB, SWOT, CHART_WETTBEWERB } from '../../domain/marktData';

export function MarktView({ activeSubView = 's-markt' }: { activeSubView?: string }) {
  if (activeSubView === 's-wettbewerb') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Markt & Wettbewerb" title={WETTBEWERB.title} description="Vergleich führender B2B CRM & Lead-Systeme." />
        
        {/* Wettbewerb Chart */}
        <ChartFrame
          title="Marktanteile Cloud-CRM Europa / DACH (%)"
          subtitle="Verteilung der Marktanteile im B2B-Mittelstand"
          sourceLabel="Marktanalyse 2025"
        >
          <SimpleChart config={CHART_WETTBEWERB} />
        </ChartFrame>

        <Card padding="0">
          <Table 
            columns={WETTBEWERB.headers.map((h: string, i: number) => ({ key: String(i), label: h }))}
            rows={WETTBEWERB.rows.map((r: string[]) => ({ 0: r[0], 1: r[1], 2: r[2], 3: r[3], 4: r[4] }))}
          />
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-swot') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Markt & Wettbewerb" title={SWOT.title} description="Stärken, Schwächen, Chancen und Risiken." />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
          <Card featured style={{ borderLeft: '4px solid var(--color-primary)' }}>
            <h3 style={{ margin: '0 0 12px', color: 'var(--color-primary)', fontFamily: 'var(--font-display)' }}>💪 Stärken (Strengths)</h3>
            <ul style={{ paddingLeft: '18px', fontSize: '13.5px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {SWOT.strengths.map((s: string, i: number) => <li key={i}>{s}</li>)}
            </ul>
          </Card>
          <Card style={{ borderLeft: '4px solid var(--color-error)' }}>
            <h3 style={{ margin: '0 0 12px', color: 'var(--color-error)', fontFamily: 'var(--font-display)' }}>⚠️ Schwächen (Weaknesses)</h3>
            <ul style={{ paddingLeft: '18px', fontSize: '13.5px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {SWOT.weaknesses.map((w: string, i: number) => <li key={i}>{w}</li>)}
            </ul>
          </Card>
          <Card style={{ borderLeft: '4px solid var(--color-accent)' }}>
            <h3 style={{ margin: '0 0 12px', color: 'var(--color-accent)', fontFamily: 'var(--font-display)' }}>🚀 Chancen (Opportunities)</h3>
            <ul style={{ paddingLeft: '18px', fontSize: '13.5px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {SWOT.opportunities.map((o: string, i: number) => <li key={i}>{o}</li>)}
            </ul>
          </Card>
          <Card style={{ borderLeft: '4px solid var(--color-text-muted)' }}>
            <h3 style={{ margin: '0 0 12px', color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)' }}>🛡️ Risiken (Threats)</h3>
            <ul style={{ paddingLeft: '18px', fontSize: '13.5px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {SWOT.threats.map((t: string, i: number) => <li key={i}>{t}</li>)}
            </ul>
          </Card>
        </div>
      </div>
    );
  }

  // Default: s-markt
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Markt & Wettbewerb" title={MARKT.title} description="Marktpotenzial im DACH-Mittelstand." />
      <Card padding="0">
        <Table columns={[{ key: '0', label: 'Markt-Segment' }, { key: '1', label: 'Potenzial & Daten' }]} rows={MARKT.overview.map((o: string[]) => ({ 0: o[0], 1: o[1] }))} />
      </Card>
    </div>
  );
}
