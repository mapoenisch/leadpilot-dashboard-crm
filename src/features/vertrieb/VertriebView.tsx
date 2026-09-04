import React from 'react';
import { FunnelPage } from './pages/FunnelPage';
import { SlaPage } from './pages/SlaPage';
import { ChannelsPage } from './pages/ChannelsPage';
import { PlanningPage } from './pages/PlanningPage';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { SimpleChart, ChartFrame } from '@/components/ui/Charts';
import { MBUDGET, BRAND, CONTENT, TOOLS, KAMPAGNE } from '@/domain/vertriebData';

export interface VertriebViewProps {
  activeSubView?: string;
}

export function VertriebView({ activeSubView = 's-funnel' }: VertriebViewProps) {
  if (activeSubView === 's-sla') return <SlaPage />;
  if (activeSubView === 's-kanaele') return <ChannelsPage />;
  if (activeSubView === 's-planung') return <PlanningPage />;

  if (activeSubView === 's-mbudget') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Vertrieb & Marketing" title="Marketing-Budget & ROI" description="Soll/Ist Budget-Vergleich." />
        <ChartFrame
          title="Budget vs. Ist nach Kanal (€)"
          subtitle="Soll-Budget im Vergleich zu den tatsächlichen Ausgaben 2025"
          sourceLabel="Finanzcontrolling"
        >
          <SimpleChart config={MBUDGET.chartSpend as any} />
        </ChartFrame>
        <Card padding="0">
          <Table columns={MBUDGET.headers.map((h, i) => ({ key: String(i), label: h }))} rows={MBUDGET.rows.map(r => ({ 0: r[0], 1: r[1], 2: r[2], 3: r[3], 4: r[4], 5: r[5], 6: r[6] }))} />
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-brand') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Vertrieb & Marketing" title="Brand & Digital Presence" description="Reichweite und Bewertungen." />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 'var(--space-4)' }}>
          {BRAND.metrics.map((m) => (
            <Card key={m.label}>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{m.label}</div>
              <div style={{ fontSize: '24px', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-primary)', marginTop: '4px' }}>{m.val}</div>
            </Card>
          ))}
        </div>
        <ChartFrame
          title="Wachstum Besucher, Follower & Abonnenten (2025)"
          subtitle="Monatliche Entwicklung der digitalen Reichweite"
          sourceLabel="Web & Social Analytics"
        >
          <SimpleChart config={BRAND.chart as any} />
        </ChartFrame>
      </div>
    );
  }

  if (activeSubView === 's-content') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Vertrieb & Marketing" title={CONTENT.title} description="Schwerpunkte der LeadPilot Content-Strategie." />
        <Card featured>
          <ul style={{ paddingLeft: '18px', fontSize: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {CONTENT.focusAreas.map((f, i) => <li key={i}>{f}</li>)}
          </ul>
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-tools') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Vertrieb & Marketing" title={TOOLS.title} description="Digitale Softwarelösungen im Vertrieb." />
        <Card padding="0">
          <Table columns={[{ key: 'tool', label: 'Tool' }, { key: 'usage', label: 'Einsatzbereich' }]} rows={TOOLS.stack} />
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-kampagne') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Vertrieb & Marketing" title={KAMPAGNE.title} description={KAMPAGNE.summary} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 'var(--space-4)' }}>
          {KAMPAGNE.kpis.map((k) => (
            <Card key={k.label}>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{k.label}</div>
              <div style={{ fontSize: '26px', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-primary)', marginTop: '4px' }}>{k.val}</div>
            </Card>
          ))}
        </div>
        <ChartFrame
          title="Kampagnenbudget-Verteilung Connect (€ 2.500 gesamt)"
          subtitle="Allokation der Mittel auf Kanäle und Maßnahmen"
          sourceLabel="Kampagnenplanung"
        >
          <SimpleChart config={KAMPAGNE.chartKampbudget as any} />
        </ChartFrame>
      </div>
    );
  }

  return <FunnelPage />;
}
