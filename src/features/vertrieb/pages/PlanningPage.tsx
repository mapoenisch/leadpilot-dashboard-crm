import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SimpleChart, ChartFrame } from '@/components/ui/Charts';
import { PLANUNG } from '@/domain/vertriebData';

export function PlanningPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader eyebrow="Vertrieb & Marketing" title={PLANUNG.title} description="Geplante Kampagnen und Budgetallokation H2 2026." />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">H2 2026</Badge>
          <Badge variant="neutral">Budget & Kampagnen</Badge>
        </div>
      </div>

      {/* Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-5)' }}>
        <ChartFrame
          title="Marketing-Budget 6-Monats-Planung H2 2026 (€)"
          subtitle="Geplante Mittelverwendung je Monat"
          sourceLabel="Marketing-Plan 2026"
        >
          <SimpleChart config={PLANUNG.chartPlanbudget as any} />
        </ChartFrame>

        <ChartFrame
          title="Marketing-Ziel-KPIs (Basis 2025 vs. Ziel Jan 2027)"
          subtitle="Strategische Zielkennzahlen im Vergleich"
          sourceLabel="Strategie-Roadmap"
        >
          <SimpleChart config={PLANUNG.chartPlankpi as any} />
        </ChartFrame>
      </div>

      <Card padding="0" variant="glass" style={{ border: '1px solid var(--color-border)' }}>
        {/* Desktop & Tablet semantic table */}
        <div className="fachbereiche-v2-desktop-table">
          <table className="fachbereiche-v2-table">
            <thead>
              <tr>
                <th scope="col" style={{ width: '30%' }}>Initiative</th>
                <th scope="col" style={{ width: '20%' }}>Budget</th>
                <th scope="col">Zielsetzung</th>
              </tr>
            </thead>
            <tbody>
              {PLANUNG.initiatives.map((item: { name: string; budget: string; target: string }, idx: number) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{item.name}</td>
                  <td><Badge variant="cyan">{item.budget}</Badge></td>
                  <td style={{ color: 'var(--color-text)' }}>{item.target}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile semantic cards */}
        <div className="fachbereiche-v2-mobile-cards" style={{ padding: 'var(--space-3)' }}>
          {PLANUNG.initiatives.map((item: { name: string; budget: string; target: string }, idx: number) => (
            <div key={idx} className="fachbereiche-v2-mobile-card">
              <div className="fachbereiche-v2-mobile-card-header">
                <div className="fachbereiche-v2-mobile-card-title">{item.name}</div>
                <Badge variant="cyan">{item.budget}</Badge>
              </div>
              <div style={{ fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: 1.4 }}>
                {item.target}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
