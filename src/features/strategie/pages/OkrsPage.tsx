import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SimpleChart, ChartFrame } from '@/components/ui/Charts';
import { OKR, CHART_OKR } from '@/domain/strategieData';

export function OkrsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Strategie" title={OKR.title} description="Ziele und Schlüsselergebnisse für 2026." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">OKR 2026</Badge>
          <Badge variant="neutral">{OKR.objectives.length} Objectives</Badge>
        </div>
      </div>

      {/* OKR Target Gap Chart */}
      <ChartFrame
        title="Zielerreichung & Zielkorridore (Basis 2025 vs. Ziel 2026)"
        subtitle="Gegenüberstellung strategischer Zielwerte der OKR-Planung"
        sourceLabel="OKR 2026"
      >
        <SimpleChart config={CHART_OKR} />
      </ChartFrame>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {OKR.objectives.map((o: { title: string; krs: string[] }, idx: number) => (
          <Card key={o.title} variant="glass" style={{ border: '1px solid var(--color-border)', borderLeft: '4px solid var(--color-primary)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-2)', marginBottom: '12px' }}>
              <h3 style={{ margin: 0, color: 'var(--color-primary)', fontFamily: 'var(--font-display)', fontSize: '17px' }}>
                Objective {idx + 1}: {o.title}
              </h3>
              <Badge variant="neutral">{o.krs.length} Key Results</Badge>
            </div>
            <ul style={{ paddingLeft: '18px', fontSize: '13.5px', display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--color-text)', margin: 0 }}>
              {o.krs.map((kr: string, i: number) => (
                <li key={i} style={{ lineHeight: 1.4 }}>{kr}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}
