import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { SimpleChart, ChartFrame } from '../../components/ui/Charts';
import { FUNKTION, PRICING, PERF, ROADMAP, INTEGR, CHART_PRODUKT, CHART_CHURN } from '../../domain/produktData';

export function ProduktView({ activeSubView = 's-funktion' }: { activeSubView?: string }) {
  if (activeSubView === 's-pricing') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Produkt" title={PRICING.title} description="Transparente SaaS-Pakete für den B2B-Mittelstand." />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-5)' }}>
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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)' }}>
          {PERF.metrics.map((m) => (
            <Card key={m.label}>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>{m.label}</div>
              <div style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 700, margin: '6px 0' }}>{m.val}</div>
            </Card>
          ))}
        </div>

        {/* Charts Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-5)' }}>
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
        <Card padding="0">
          <Table 
            columns={[
              { key: 'quarter', label: 'Quartal' },
              { key: 'title', label: 'Feature Release' },
              { key: 'status', label: 'Status', render: (r: any) => <Badge variant={r.status === 'In Arbeit' ? 'orange' : 'neutral'}>{r.status}</Badge> },
              { key: 'desc', label: 'Beschreibung' },
            ]}
            rows={ROADMAP.releases}
          />
        </Card>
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
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
        {FUNKTION.modules.map((m) => (
          <Card key={m.name} featured>
            <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--font-display)', color: 'var(--color-primary)' }}>{m.name}</h3>
            <p style={{ margin: 0, color: 'var(--color-text)', fontSize: '14px', lineHeight: 1.5 }}>{m.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
