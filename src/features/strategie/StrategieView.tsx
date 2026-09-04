import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { SimpleChart, ChartFrame, DivergingBarChart } from '@/components/ui/Charts';
import { OKR, BSC, MASSNAHMEN, TREIBER, RISIKO, CHART_OKR, CHART_TREIBER } from '@/domain/strategieData';
import { GoalRunway } from './components/GoalRunway';
import { BalancedScorecardPath } from './components/BalancedScorecardPath';

export function StrategieView({ activeSubView = 's-okr' }: { activeSubView?: string }) {
  if (activeSubView === 's-bsc') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Strategie" title={BSC.title} description="Ausgewogene Steuerungskennzahlen." />
        <BalancedScorecardPath />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 'var(--space-4)' }}>
          {BSC.perspectives.map((p: { name: string; kpis: string }) => (
            <Card key={p.name} style={{ minWidth: 0, overflowWrap: 'anywhere' }}>
              <h4 style={{ margin: '0 0 8px', color: 'var(--color-primary)', overflowWrap: 'anywhere', wordBreak: 'break-word' }}>{p.name} Perspektive</h4>
              <p style={{ margin: 0, color: 'var(--color-text)', fontSize: '13.5px', overflowWrap: 'anywhere', wordBreak: 'break-word' }}>{p.kpis}</p>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (activeSubView === 's-massnahmen') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Strategie" title={MASSNAHMEN.title} description="Priorisiertes Maßnahmenportfolio." />
        <Card padding="0">
          <Table 
            columns={[{ key: 'name', label: 'Maßnahme' }, { key: 'prio', label: 'Priorität', render: (r: any) => <Badge variant="orange">{r.prio}</Badge> }, { key: 'owner', label: 'Owner' }]} 
            rows={MASSNAHMEN.items} 
          />
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-treiber') {
    const driverImpacts = [
      { label: 'Trial-to-Paid 18 % → 26 %', delta: 72000, baseline: 411840, isFavorable: true, note: 'Hebel 2: Guided Product Onboarding Flow' },
      { label: 'Account-Churn 2,8 % → 1,8 %', delta: 58000, baseline: 411840, isFavorable: true, note: 'Hebel 3: ICP-Qualifizierung & Churn-Prävention' },
      { label: 'Partner- & Empfehlungsprogramm', delta: 34000, baseline: 411840, isFavorable: true, note: 'Hebel 1: Skalierung Partnernetzwerk (CAC 492 €)' },
      { label: 'ICP-Schärfung & ARPA-Optimierung', delta: 26000, baseline: 411840, isFavorable: true, note: 'Fokus auf Midmarket & Enterprise' },
      { label: 'Upsell Starter → Professional', delta: 18000, baseline: 411840, isFavorable: true, note: 'Feature-Gating und Add-on Expansion' },
    ];

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Strategie" title={TREIBER.title} description="Wachstumstreiber & Sensitivitäts-Effektbaum 2026+." />
        
        {/* Diverging Driver Impact Chart */}
        <ChartFrame
          title="ARR-Wachstumseffekte der Kernhebel (€)"
          subtitle="Quantifizierter Mehrwert je strategischem Wachstumshebel auf den ARR 2026"
          sourceLabel="Sensitivitätsmodell 2026"
        >
          <DivergingBarChart items={driverImpacts} unit="€" />
        </ChartFrame>

        <Card featured style={{ minWidth: 0, overflowWrap: 'anywhere' }}>
          <ul style={{ paddingLeft: '18px', fontSize: '14px', display: 'flex', flexDirection: 'column', gap: '10px', margin: 0 }}>
            {TREIBER.drivers.map((d: string, i: number) => <li key={i} style={{ overflowWrap: 'anywhere' }}>{d}</li>)}
          </ul>
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-risiko') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Strategie" title="Risikoregister" description="Identifizierte Unternehmensrisiken & Vorbeugemaßnahmen." />
        <Card padding="0">
          <Table columns={RISIKO.headers.map((h: string, i: number) => ({ key: String(i), label: h }))} rows={RISIKO.rows.map(r => ({ 0: r[0], 1: r[1], 2: r[2], 3: r[3] }))} />
        </Card>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Strategie" title={OKR.title} description="Ziele und Schlüsselergebnisse für 2026." />
      <GoalRunway />
      
      {/* OKR Target Gap Chart */}
      <ChartFrame
        title="Zielerreichung & Zielkorridore (Basis 2025 vs. Ziel 2026)"
        subtitle="Gegenüberstellung strategischer Zielwerte der OKR-Planung"
        sourceLabel="OKR 2026"
      >
        <SimpleChart config={CHART_OKR} />
      </ChartFrame>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
        {OKR.objectives.map((o: { title: string; krs: string[] }) => (
          <Card key={o.title} featured style={{ minWidth: 0, overflowWrap: 'anywhere' }}>
            <h3 style={{ margin: '0 0 12px', color: 'var(--color-primary)', fontFamily: 'var(--font-display)', overflowWrap: 'anywhere', wordBreak: 'break-word' }}>{o.title}</h3>
            <ul style={{ paddingLeft: '18px', fontSize: '13.5px', display: 'flex', flexDirection: 'column', gap: '6px', overflowWrap: 'anywhere' }}>
              {o.krs.map((kr: string, i: number) => <li key={i} style={{ overflowWrap: 'anywhere', wordBreak: 'break-word' }}>{kr}</li>)}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}
