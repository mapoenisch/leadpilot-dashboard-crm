import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { SimpleChart, ChartFrame } from '../../components/ui/Charts';
import { FUNKTION, PRICING, PERF, ROADMAP, INTEGR, CHART_PRODUKT, CHART_CHURN } from '../../domain/produktData';
import { OperationsHub } from './components/OperationsHub';
import { ProductHealth } from './components/ProductHealth';
import { RoadmapHorizons } from './components/RoadmapHorizons';

export function ProduktView({ activeSubView = 's-funktion' }: { activeSubView?: string }) {
  if (activeSubView === 's-pricing') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Produkt" title={PRICING.title} description="Transparente SaaS-Pakete für den B2B-Mittelstand." />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 'var(--space-5)' }}>
          {PRICING.tiers.map((t) => (
            <Card key={t.name} featured={t.featured} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '20px' }}>{t.name}</h3>
                  {t.featured && <Badge variant="cyan">Bestseller</Badge>}
                </div>
                <div style={{ margin: '16px 0 8px' }}>
                  <span style={{ fontSize: '32px', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-primary)' }}>{t.price}</span>
                  <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginLeft: '6px' }}>{t.period}</span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '16px' }}>{t.desc}</p>
                <ul style={{ paddingLeft: '18px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {t.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
              <Button variant={t.featured ? 'primary' : 'secondary'} style={{ marginTop: '24px' }}>Paket wählen</Button>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (activeSubView === 's-perf') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Produkt" title={PERF.title} description="System-Performanz & Verarbeitungsmetriken." />
        <ProductHealth />

        {/* Charts Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 'var(--space-5)' }}>
          <ChartFrame
            title="Produkt-Aktivierung & KI-Nutzung (2025)"
            subtitle="Nutzungsintensität nach Produktmodulen"
            sourceLabel="Telemetrie 2025"
          >
            <SimpleChart config={CHART_PRODUKT} />
          </ChartFrame>

          <ChartFrame
            title="Kündigungsgründe & Churn-Ursachen (2025)"
            subtitle="Verteilung der Abwanderungsursachen"
            sourceLabel="Customer Success"
          >
            <SimpleChart config={CHART_CHURN} />
          </ChartFrame>
        </div>
      </div>
    );
  }

  if (activeSubView === 's-roadmap') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Produkt" title={ROADMAP.title} description="Produkt-Releases & geplante Features für 2026." />
        <RoadmapHorizons />
      </div>
    );
  }

  if (activeSubView === 's-integr') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Produkt" title={INTEGR.title} description="Technologie-Stack & Sicherheit." />
        <Card padding="0">
          <Table columns={[{ key: 'category', label: 'Bereich' }, { key: 'tech', label: 'Technologie / Spezifikation' }]} rows={INTEGR.stack} />
        </Card>
      </div>
    );
  }

  // Default: s-funktion
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Produkt" title={FUNKTION.title} description="Die Kernmodule der LeadPilot Plattform." />
      <OperationsHub />
    </div>
  );
}
