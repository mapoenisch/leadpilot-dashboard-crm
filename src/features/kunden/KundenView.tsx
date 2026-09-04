import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';
import { ICP_SPECS } from '../../domain/icpData';
import { BUYER_PERSONA_VOLKER } from '../../domain/personaData';
import { EMPATHY, SEGMENTE, REGIONEN, TOP10, CS } from '../../domain/kundenData';
import { IcpFitMap } from './components/IcpFitMap';
import { PersonaDossier } from './components/PersonaDossier';
import { VolkerDayTimeline } from './components/VolkerDayTimeline';
import { SegmentFields } from './components/SegmentFields';
import { RevenueStaircase } from './components/RevenueStaircase';
import { CustomerPortfolio } from './components/CustomerPortfolio';

export function KundenView({ activeSubView = 's-icp' }: { activeSubView?: string }) {
  if (activeSubView === 's-persona') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader
          eyebrow="Kunden & ICP"
          title={`Buyer Persona „${BUYER_PERSONA_VOLKER.name}"`}
          description="Entscheider-Dossier und Arbeitsmomente im B2B-Mittelstand."
        />

        {/* Oben: PersonaDossier als Entscheider-Dossier für Volker */}
        <PersonaDossier />

        {/* Darunter: VolkerDayTimeline als „Ein Tag in Volkers Vertrieb“ (Arbeitsmomente 1–4) */}
        <VolkerDayTimeline />
      </div>
    );
  }

  if (activeSubView === 's-empathy') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Kunden & ICP" title={EMPATHY.title} description="Empathy Map & Hero Statement." />
        <Card featured>
          <h3 style={{ margin: '0 0 12px', color: 'var(--color-primary)', fontFamily: 'var(--font-display)' }}>Hero Statement</h3>
          <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text)' }}>{EMPATHY.heroStatement}</p>
        </Card>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
          {EMPATHY.quadrants.map((q) => (
            <Card key={q.title}>
              <h4 style={{ margin: '0 0 8px', color: 'var(--color-text)', fontFamily: 'var(--font-display)' }}>{q.title}</h4>
              <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '13.5px' }}>{q.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (activeSubView === 's-segmente') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Kunden & ICP" title={SEGMENTE.title} description="Branchen und Kundensegmente im Fokus." />

        {/* Oben: Große Hingucker-Grafik SegmentFields (Treemap nach ARR-Fläche) */}
        <SegmentFields />

        {/* Direkt darunter: RevenueStaircase kleiner mit exakten Segmentwerten */}
        <RevenueStaircase />

        {/* Regionale Verteilung */}
        <Card padding="0" style={{ overflowX: 'auto' }}>
          <div style={{ padding: 'var(--space-4) var(--space-5)', borderBottom: '1px solid var(--color-border-soft)' }}>
            <h4 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '15px', color: 'var(--color-text)' }}>{REGIONEN.title}</h4>
          </div>
          <Table
            columns={[
              { key: 'region', label: 'Region / Land' },
              { key: 'kunden', label: 'Kunden' },
              { key: 'share', label: 'Anteil' },
              { key: 'status', label: 'Status' }
            ]}
            rows={REGIONEN.rows}
          />
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-top10') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Kunden & ICP" title={TOP10.title} description="Die wichtigsten B2B-Referenzkunden der LeadPilot GmbH." />

        {/* CustomerPortfolio ersetzt die Top-10-Rangliste durch 2D-Raumkarte (Tabelle darunter integriert) */}
        <CustomerPortfolio />
      </div>
    );
  }

  if (activeSubView === 's-cs') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Kunden & ICP" title={CS.title} description="Retention, Onboarding & Customer Success KPIs." />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)' }}>
          {CS.kpis.map((k) => (
            <Card key={k.label}>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{k.label}</div>
              <div style={{ fontSize: '24px', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-primary)', marginTop: '4px' }}>{k.val}</div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // Default: s-icp
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Kunden & ICP" title={ICP_SPECS.title} description="Kriterien für den perfekten Kunden-Fit." />

      {/* IcpFitMap mit Fit-Zone & Ausschlusszone */}
      <IcpFitMap />
    </div>
  );
}
