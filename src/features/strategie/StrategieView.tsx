import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { SimpleChart } from '@/components/ui/Charts';
import { OKR, BSC, MASSNAHMEN, TREIBER, RISIKO, CHART_OKR, CHART_TREIBER } from '@/domain/strategieData';

export function StrategieView({ activeSubView = 's-okr' }: { activeSubView?: string }) {
  if (activeSubView === 's-bsc') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Strategie" title={BSC.title} description="Ausgewogene Steuerungskennzahlen." />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
          {BSC.perspectives.map((p: { name: string; kpis: string }) => (
            <Card key={p.name}>
              <h4 style={{ margin: '0 0 8px', color: 'var(--color-primary)' }}>{p.name} Perspektive</h4>
              <p style={{ margin: 0, color: 'var(--color-text)', fontSize: '13.5px' }}>{p.kpis}</p>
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
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Strategie" title={TREIBER.title} description="Wachstumstreiber & Sensitivitäts-Effektbaum 2026+." />
        
        {/* Treiber Chart */}
        <Card>
          <h4 style={{ margin: '0 0 10px', fontFamily: 'var(--font-display)', fontSize: '16px' }}>ARR-Wachstumseffekte der Kernhebel (€)</h4>
          <SimpleChart config={CHART_TREIBER} />
        </Card>

        <Card featured>
          <ul style={{ paddingLeft: '18px', fontSize: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {TREIBER.drivers.map((d: string, i: number) => <li key={i}>{d}</li>)}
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
          <Table columns={RISIKO.headers.map((h: string, i: number) => ({ key: String(i), label: h }))} rows={RISIKO.rows.map((r: string[]) => ({ 0: r[0], 1: r[1], 2: r[2], 3: r[3] }))} />
        </Card>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Strategie" title={OKR.title} description="Ziele und Schlüsselergebnisse für 2026." />
      
      {/* OKR Target Gap Chart */}
      <Card>
        <h4 style={{ margin: '0 0 10px', fontFamily: 'var(--font-display)', fontSize: '16px' }}>Zielerreichung & Zielkorridore (Basis 2025 vs. Ziel 2026)</h4>
        <SimpleChart config={CHART_OKR} />
      </Card>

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
