import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { SimpleChart, ChartFrame } from '@/components/ui/Charts';
import { OKR, CHART_OKR } from '@/domain/strategieData';

export function OkrsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Strategie" title={OKR.title} description="Ziele und Schlüsselergebnisse für 2026." />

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
          <Card key={o.title} featured>
            <h3 style={{ margin: '0 0 12px', color: 'var(--color-primary)', fontFamily: 'var(--font-display)' }}>{o.title}</h3>
            <ul style={{ paddingLeft: '18px', fontSize: '13.5px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {o.krs.map((kr: string, i: number) => <li key={i}>{kr}</li>)}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}
