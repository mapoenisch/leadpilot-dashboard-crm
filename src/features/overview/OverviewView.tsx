import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';
import { Alert } from '../../components/ui/Alert';
import { SimpleChart, ChartFrame } from '../../components/ui/Charts';
import { 
  HERO, EXEC_KPIS_1, EXEC_KPIS_2, CHART_ARR, CHART_MRR, CHART_QUARTAL, CHART_TIER, 
  NOTE_EXEC, PROFILE_ROWS, NOTE_PROFIL, HIGHLIGHTS_GOOD_ROWS, HIGHLIGHTS_BAD_ROWS, 
  NOTE_HIGHLIGHTS, BRIDGES_ROWS, SOURCES_ROWS, NOTE_DATEN 
} from '../../domain/execData';

export function OverviewView({ activeSubView = 's-exec' }: { activeSubView?: string }) {
  if (activeSubView === 's-profil') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Unternehmen" title="Unternehmenssteckbrief" description="Stammdaten & Rechtliche Eckdaten der LeadPilot GmbH." />
        <Card padding="0">
          <Table columns={[{ key: '0', label: 'Merkmal' }, { key: '1', label: 'Angabe' }]} rows={PROFILE_ROWS.map(r => ({ 0: r[0], 1: r[1] }))} />
        </Card>
        <Alert variant="info" title={NOTE_PROFIL.title}>{NOTE_PROFIL.paragraphs[0]}</Alert>
      </div>
    );
  }

  if (activeSubView === 's-highlights') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Performance" title="Jahres-Highlights 2025" description="Gewinne und operative Herausforderungen im Rückblick." />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
          <Card>
            <h3 style={{ margin: '0 0 var(--space-4)', color: 'var(--color-success)', fontFamily: 'var(--font-display)' }}>✅ Top Erfolge 2025</h3>
            <Table columns={[{ key: '0', label: 'Kategorie' }, { key: '1', label: 'Ergebnis' }]} rows={HIGHLIGHTS_GOOD_ROWS.map(r => ({ 0: r[0], 1: r[1] }))} />
          </Card>
          <Card>
            <h3 style={{ margin: '0 0 var(--space-4)', color: 'var(--color-error)', fontFamily: 'var(--font-display)' }}>⚠️ Herausforderungen</h3>
            <Table columns={[{ key: '0', label: 'Kategorie' }, { key: '1', label: 'Handlungsbedarf' }]} rows={HIGHLIGHTS_BAD_ROWS.map(r => ({ 0: r[0], 1: r[1] }))} />
          </Card>
        </div>
        <Alert variant="warning" title={NOTE_HIGHLIGHTS.title}>{NOTE_HIGHLIGHTS.paragraphs[0]}</Alert>
      </div>
    );
  }

  if (activeSubView === 's-daten') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Methodik" title="Datenbasis & Konsistenz" description="Datenquellen und Systembrücken." />
        <Card padding="0">
          <div style={{ padding: 'var(--space-4) var(--space-5)', borderBottom: '1px solid var(--color-border-soft)' }}>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)' }}>Systemschnittstellen & Datenfluss</h3>
          </div>
          <Table columns={[{ key: '0', label: 'System' }, { key: '1', label: 'Verwendungszweck' }]} rows={BRIDGES_ROWS.map(r => ({ 0: r[0], 1: r[1] }))} />
        </Card>
        <Alert variant="info" title={NOTE_DATEN.title}>{NOTE_DATEN.paragraphs[0]}</Alert>
      </div>
    );
  }

  // Default: s-exec (Executive Dashboard)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow={HERO.eyebrow} title={HERO.title} description={HERO.subtitle} />

      {/* KPI Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)' }}>
        {EXEC_KPIS_1.map((k) => (
          <Card key={k.label} featured={k.highlight}>
            <div style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>{k.label}</div>
            <div style={{ color: 'var(--color-text)', fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 700, margin: '4px 0' }}>{k.value}</div>
            <div style={{ color: k.highlight ? 'var(--color-primary)' : 'var(--color-text-muted)', fontSize: '12px' }}>{k.note}</div>
          </Card>
        ))}
      </div>

      {/* KPI Row 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)' }}>
        {EXEC_KPIS_2.map((k) => (
          <Card key={k.label}>
            <div style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>{k.label}</div>
            <div style={{ color: 'var(--color-text)', fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 600, margin: '4px 0' }}>{k.value}</div>
            <div style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>{k.note}</div>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-5)' }}>
        <ChartFrame
          title="ARR-Entwicklung (2024 – 2025)"
          subtitle="Historischer Verlauf des Annual Recurring Revenue"
          sourceLabel="Ebene A Baseline"
        >
          <SimpleChart config={CHART_ARR as any} />
        </ChartFrame>

        <ChartFrame
          title="MRR-Verteilung nach Paketen"
          subtitle="Umsatzbeitrag nach Starter, Professional und Enterprise"
          sourceLabel="Stammdaten 2025"
        >
          <SimpleChart config={CHART_MRR as any} />
        </ChartFrame>

        <ChartFrame
          title="Quartalsentwicklung 2025"
          subtitle="Q1–Q4 Erlös- und Kostenentwicklung im Jahresverlauf"
          sourceLabel="GuV 2025"
        >
          <SimpleChart config={CHART_QUARTAL as any} />
        </ChartFrame>

        <ChartFrame
          title="Kundensektoren DACH"
          subtitle="Verteilung der aktiven Kundenbasis nach Zielbranchen"
          sourceLabel="CRM Baseline"
        >
          <SimpleChart config={CHART_TIER as any} />
        </ChartFrame>
      </div>

      <Alert variant="info" title={NOTE_EXEC.title}>
        {NOTE_EXEC.paragraphs.join(' ')}
      </Alert>
    </div>
  );
}
