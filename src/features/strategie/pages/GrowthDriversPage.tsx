import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ChartFrame, DivergingBarChart } from '@/components/ui/Charts';
import { TREIBER } from '@/domain/strategieData';

export function GrowthDriversPage() {
  const driverImpacts = [
    { label: 'Trial-to-Paid 18 % → 26 %', delta: 72000, baseline: 411840, isFavorable: true, note: 'Hebel 2: Guided Product Onboarding Flow' },
    { label: 'Account-Churn 2,8 % → 1,8 %', delta: 58000, baseline: 411840, isFavorable: true, note: 'Hebel 3: ICP-Qualifizierung & Churn-Prävention' },
    { label: 'Partner- & Empfehlungsprogramm', delta: 34000, baseline: 411840, isFavorable: true, note: 'Hebel 1: Skalierung Partnernetzwerk (CAC 492 €)' },
    { label: 'ICP-Schärfung & ARPA-Optimierung', delta: 26000, baseline: 411840, isFavorable: true, note: 'Fokus auf Midmarket & Enterprise' },
    { label: 'Upsell Starter → Professional', delta: 18000, baseline: 411840, isFavorable: true, note: 'Feature-Gating und Add-on Expansion' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Strategie" title={TREIBER.title} description="Wachstumstreiber & Sensitivitäts-Effektbaum 2026+." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">Wachstumstreiber</Badge>
          <Badge variant="neutral">Sensitivitätsmodell 2026+</Badge>
        </div>
      </div>

      {/* Diverging Driver Impact Chart */}
      <ChartFrame
        title="ARR-Wachstumseffekte der Kernhebel (€)"
        subtitle="Quantifizierter Mehrwert je strategischem Wachstumshebel auf den ARR 2026"
        sourceLabel="Sensitivitätsmodell 2026"
      >
        <DivergingBarChart items={driverImpacts} unit="€" />
      </ChartFrame>

      <Card variant="glass" style={{ border: '1px solid var(--color-border)' }}>
        <div style={{ marginBottom: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0, color: 'var(--color-primary)', fontFamily: 'var(--font-display)', fontSize: '17px' }}>
            Strategische Kernhebel im Überblick
          </h3>
          <Badge variant="cyan">{TREIBER.drivers.length} Hebel definiert</Badge>
        </div>
        <ul style={{ paddingLeft: '18px', fontSize: '13.5px', display: 'flex', flexDirection: 'column', gap: '10px', color: 'var(--color-text)', margin: 0 }}>
          {TREIBER.drivers.map((d: string, i: number) => (
            <li key={i} style={{ lineHeight: 1.4 }}>{d}</li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
