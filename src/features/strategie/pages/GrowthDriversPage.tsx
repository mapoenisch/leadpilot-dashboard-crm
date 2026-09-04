import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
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
      <SectionHeader eyebrow="Strategie" title={TREIBER.title} description="Wachstumstreiber & Sensitivitäts-Effektbaum 2026+." />

      {/* Diverging Driver Impact Chart */}
      <ChartFrame
        title="ARR-Wachstumseffekte der Kernhebel (€)"
        subtitle="Quantifizierter Mehrwert je strategischem Wachstumshebel auf den ARR 2026"
        sourceLabel="Sensitivitätsmodell 2026"
      >
        <DivergingBarChart items={driverImpacts} unit="€" />
      </ChartFrame>

      <Card featured>
        <ul style={{ paddingLeft: '18px', fontSize: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {TREIBER.drivers.map((d: string, i: number) => <li key={i}>{d}</li>)}
        </ul>
      </Card>
    </div>
  );
}
