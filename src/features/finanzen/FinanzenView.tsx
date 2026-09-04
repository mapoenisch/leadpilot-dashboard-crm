import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';
import { SimpleChart, ChartFrame } from '../../components/ui/Charts';
import { GUV, BILANZ, UNIT, BUDGET, CHART_ERLOESE, CHART_KOSTEN, CHART_MRR26, CHART_CHURN26, CHART_BUDGET } from '../../domain/finanzenData';
import { RevenueCostShoreline } from './components/RevenueCostShoreline';
import { CapitalCut } from './components/CapitalCut';
import { SaasMotor } from './components/SaasMotor';

export function FinanzenView({ activeSubView = 's-guv' }: { activeSubView?: string }) {
  if (activeSubView === 's-bilanz') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Finanzen" title="Bilanz 2025" description="Aktiva und Passiva der LeadPilot GmbH." />
        <CapitalCut />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 'var(--space-5)' }}>
          <Card padding="0" style={{ overflowX: 'auto' }}>
            <div style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--color-border-soft)' }}>
              <h3 style={{ margin: 0, color: 'var(--color-primary)' }}>AKTIVA</h3>
            </div>
            <Table columns={[{ key: '0', label: 'Position' }, { key: '1', label: 'Betrag' }]} rows={BILANZ.aktiva.map(r => ({ 0: r[0], 1: r[1] }))} />
          </Card>
          <Card padding="0" style={{ overflowX: 'auto' }}>
            <div style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--color-border-soft)' }}>
              <h3 style={{ margin: 0, color: 'var(--color-accent)' }}>PASSIVA</h3>
            </div>
            <Table columns={[{ key: '0', label: 'Position' }, { key: '1', label: 'Betrag' }]} rows={BILANZ.passiva.map(r => ({ 0: r[0], 1: r[1] }))} />
          </Card>
        </div>
      </div>
    );
  }

  if (activeSubView === 's-unit') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Finanzen" title={UNIT.title} description="SaaS Wirtschaftlichkeits-Kennzahlen & Projektionen." />
        <SaasMotor />
        
        {/* KPI Metrics Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 'var(--space-4)' }}>
          {UNIT.metrics.map((m) => (
            <Card key={m.label} featured>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{m.label}</div>
              <div style={{ fontSize: '26px', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-primary)', marginTop: '4px' }}>{m.val}</div>
            </Card>
          ))}
        </div>

        {/* Charts Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 'var(--space-5)' }}>
          <ChartFrame
            title="MRR-Projektion 2026 (€)"
            subtitle="Monatliche MRR-Wachstumserwartung für 2026"
            sourceLabel="Finanzmodell 2026"
          >
            <SimpleChart config={CHART_MRR26} />
          </ChartFrame>

          <ChartFrame
            title="Churn- & Trial-Entwicklung 2026 (%)"
            subtitle="Entwicklung der Abwanderungs- und Testraten"
            sourceLabel="Unit Economics"
          >
            <SimpleChart config={CHART_CHURN26} />
          </ChartFrame>
        </div>
      </div>
    );
  }

  if (activeSubView === 's-budget') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Finanzen" title={BUDGET.title} description="Geplante Ausgaben und Ressourcenverteilung." />
        
        <ChartFrame
          title="Budget- und Kostenallokation 2026"
          subtitle="Geplante Mittelverwendung (€ 830.000 Gesamtbudget)"
          sourceLabel="Budgetplanung 2026"
        >
          <SimpleChart config={CHART_BUDGET} />
        </ChartFrame>

        <Card padding="0" style={{ overflowX: 'auto' }}>
          <Table columns={[{ key: 'area', label: 'Bereich' }, { key: 'budget', label: 'Budget' }, { key: 'share', label: 'Anteil' }]} rows={BUDGET.allocations} />
        </Card>
      </div>
    );
  }

  // Default: s-guv
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Finanzen" title="Gewinn- und Verlustrechnung (GuV)" description="Geprüfte Finanzergebnisse 2024 – 2026." />
      <RevenueCostShoreline />
      
      {/* GuV Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 'var(--space-5)' }}>
        <ChartFrame
          title="Erlösstruktur 2025 (€ 336.000 Gesamtumsatz)"
          subtitle="Zusammensetzung nach MRR, Professional Services und Setup"
          sourceLabel="GuV 2025"
        >
          <SimpleChart config={CHART_ERLOESE} />
        </ChartFrame>

        <ChartFrame
          title="Kostenstruktur GuV FY 2024 vs. FY 2025 (k€)"
          subtitle="OPEX-Vergleich nach operativen Kostenarten"
          sourceLabel="GuV Vergleich"
        >
          <SimpleChart config={CHART_KOSTEN} />
        </ChartFrame>
      </div>

      <Card padding="0" style={{ overflowX: 'auto' }}>
        <Table columns={GUV.headers.map((h, i) => ({ key: String(i), label: h }))} rows={GUV.rows.map(r => ({ 0: r[0], 1: r[1], 2: r[2], 3: r[3] }))} />
      </Card>
    </div>
  );
}
