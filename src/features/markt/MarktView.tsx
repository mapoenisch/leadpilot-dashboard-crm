import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';
import { SimpleChart, ChartFrame } from '../../components/ui/Charts';
import { MARKT, WETTBEWERB, SWOT, CHART_WETTBEWERB } from '../../domain/marktData';
import { MarketOpportunityStack } from './components/MarketOpportunityStack';
import { DecisionTopology } from './components/DecisionTopology';
import { SwotCompass } from './components/SwotCompass';

export function MarktView({ activeSubView = 's-markt' }: { activeSubView?: string }) {
  if (activeSubView === 's-wettbewerb') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Markt & Wettbewerb" title={WETTBEWERB.title} description="Vergleich führender B2B CRM & Lead-Systeme." />

        {/* Facelift Visual: DecisionTopology */}
        <DecisionTopology />

        {/* Wettbewerb Chart (Marktanteile) */}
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

        {/* Facelift Visual: SwotCompass */}
        <SwotCompass />
      </div>
    );
  }

  // Default: s-markt
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Markt & Wettbewerb" title={MARKT.title} description="Marktpotenzial im DACH-Mittelstand." />

      {/* Facelift Visual: MarketOpportunityStack */}
      <MarketOpportunityStack />
    </div>
  );
}
