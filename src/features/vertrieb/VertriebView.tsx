import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';
import { Alert } from '../../components/ui/Alert';
import { SimpleChart, ChartFrame, SteppedFunnelChart } from '../../components/ui/Charts';
import { FUNNEL, SLA, KANAELE, MBUDGET, BRAND, CONTENT, TOOLS, PLANUNG, KAMPAGNE } from '../../domain/vertriebData';
import { FunnelLeakageWaterfall } from './components/FunnelLeakageWaterfall';
import { SlaSwimlane } from './components/SlaSwimlane';
import { ChannelInvestmentRoute } from './components/ChannelInvestmentRoute';
import { BudgetTargetLadder } from './components/BudgetTargetLadder';

export function VertriebView({ activeSubView = 's-funnel' }: { activeSubView?: string }) {
  if (activeSubView === 's-sla') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Vertrieb & Marketing" title="SLA Marketing & Sales" description={SLA.handoff.title} />
        <SlaSwimlane />
        <Card padding="0" style={{ overflowX: 'auto' }}>
          <Table columns={SLA.handoff.headers.map((h, i) => ({ key: String(i), label: h }))} rows={SLA.handoff.rows.map(r => ({ 0: r[0], 1: r[1] }))} />
        </Card>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-5)' }}>
          <Card style={{ borderLeft: '4px solid var(--color-primary)' }}>
            <h4 style={{ margin: '0 0 10px', color: 'var(--color-primary)' }}>Marketing Pflichten</h4>
            <ul style={{ paddingLeft: '18px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {SLA.marketing.map((m, i) => <li key={i}>{m}</li>)}
            </ul>
          </Card>
          <Card style={{ borderLeft: '4px solid var(--color-accent)' }}>
            <h4 style={{ margin: '0 0 10px', color: 'var(--color-accent)' }}>Sales Pflichten</h4>
            <ul style={{ paddingLeft: '18px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {SLA.sales.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          </Card>
        </div>
      </div>
    );
  }

  if (activeSubView === 's-kanaele') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Vertrieb & Marketing" title="Kanalperformance & CAC-Index" description="Analyse aller Akquisitionskanäle." />
        <ChannelInvestmentRoute />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 'var(--space-5)' }}>
          <ChartFrame
            title="Kanalverteilung (% Neukunden)"
            subtitle="Anteil der Kundenakquise nach Kanal"
            sourceLabel="Vertriebsanalyse 2025"
          >
            <SimpleChart config={KANAELE.chartKanal as any} />
          </ChartFrame>

          <ChartFrame
            title="CAC nach Kanal (€)"
            subtitle="Customer Acquisition Cost je Akquisitionskanal"
            sourceLabel="Vertriebscontrolling"
          >
            <SimpleChart config={KANAELE.chartRoi as any} />
          </ChartFrame>
        </div>
        <Card padding="0" style={{ overflowX: 'auto' }}>
          <Table columns={KANAELE.headers.map((h, i) => ({ key: String(i), label: h }))} rows={KANAELE.rows.map(r => ({ 0: r[0], 1: r[1], 2: r[2], 3: r[3], 4: r[4], 5: r[5], 6: r[6] }))} />
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-mbudget') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Vertrieb & Marketing" title="Marketing-Budget & ROI" description="Soll/Ist Budget-Vergleich." />
        
        <ChartFrame
          title="Budget vs. Ist nach Kanal (€)"
          subtitle="Soll-Budget im Vergleich zu den tatsächlichen Ausgaben 2025"
          sourceLabel="Finanzcontrolling"
        >
          <SimpleChart config={MBUDGET.chartSpend as any} />
        </ChartFrame>

        <Card padding="0">
          <Table columns={MBUDGET.headers.map((h, i) => ({ key: String(i), label: h }))} rows={MBUDGET.rows.map(r => ({ 0: r[0], 1: r[1], 2: r[2], 3: r[3], 4: r[4], 5: r[5], 6: r[6] }))} />
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-brand') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Vertrieb & Marketing" title="Brand & Digital Presence" description="Reichweite und Bewertungen." />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 'var(--space-4)' }}>
          {BRAND.metrics.map((m) => (
            <Card key={m.label}>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{m.label}</div>
              <div style={{ fontSize: '24px', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-primary)', marginTop: '4px' }}>{m.val}</div>
            </Card>
          ))}
        </div>
        <ChartFrame
          title="Wachstum Besucher, Follower & Abonnenten (2025)"
          subtitle="Monatliche Entwicklung der digitalen Reichweite"
          sourceLabel="Web & Social Analytics"
        >
          <SimpleChart config={BRAND.chart as any} />
        </ChartFrame>
      </div>
    );
  }

  if (activeSubView === 's-content') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Vertrieb & Marketing" title={CONTENT.title} description="Schwerpunkte der LeadPilot Content-Strategie." />
        <Card featured>
          <ul style={{ paddingLeft: '18px', fontSize: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {CONTENT.focusAreas.map((f, i) => <li key={i}>{f}</li>)}
          </ul>
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-tools') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Vertrieb & Marketing" title={TOOLS.title} description="Digitale Softwarelösungen im Vertrieb." />
        <Card padding="0">
          <Table columns={[{ key: 'tool', label: 'Tool' }, { key: 'usage', label: 'Einsatzbereich' }]} rows={TOOLS.stack} />
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-planung') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Vertrieb & Marketing" title={PLANUNG.title} description="Geplante Kampagnen und Budgetallokation H2 2026." />
        <BudgetTargetLadder />
        
        {/* Charts Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 'var(--space-5)' }}>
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

        <Card padding="0" style={{ overflowX: 'auto' }}>
          <Table columns={[{ key: 'name', label: 'Initiative' }, { key: 'budget', label: 'Budget' }, { key: 'target', label: 'Zielsetzung' }]} rows={PLANUNG.initiatives} />
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-kampagne') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Vertrieb & Marketing" title={KAMPAGNE.title} description={KAMPAGNE.summary} />
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 'var(--space-4)' }}>
          {KAMPAGNE.kpis.map((k) => (
            <Card key={k.label}>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{k.label}</div>
              <div style={{ fontSize: '26px', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-primary)', marginTop: '4px' }}>{k.val}</div>
            </Card>
          ))}
        </div>

        <ChartFrame
          title="Kampagnenbudget-Verteilung Connect (€ 2.500 gesamt)"
          subtitle="Allokation der Mittel auf Kanäle und Maßnahmen"
          sourceLabel="Kampagnenplanung"
        >
          <SimpleChart config={KAMPAGNE.chartKampbudget as any} />
        </ChartFrame>
      </div>
    );
  }

  // Default: s-funnel
  const funnelStages = [
    { name: 'Leads gesamt', count: 1776, conversionRateToNext: 29.0 },
    { name: 'MQL', count: 516, conversionRateToNext: 37.2 },
    { name: 'SQL', count: 192, conversionRateToNext: 56.3, isBottleneck: true, bottleneckReason: 'Trial-Conversion Hebel' },
    { name: 'Angebote', count: 108, conversionRateToNext: 43.5 },
    { name: 'Neukunden (Won)', count: 47 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Vertrieb & Marketing" title="Sales Funnel 2025" description="Conversion-Raten über alle Trichterstufen." />
      
      {/* 1. Stepped Stage Funnel */}
      <ChartFrame
        title="Sales Pipeline Funnel Stufen (FY 2025)"
        subtitle="Durchlaufende Leads, Stufen-Conversion und Engpass-Erkennung"
        sourceLabel="CRM Funnel 2025"
        style={{ overflowX: 'auto' }}
      >
        <SteppedFunnelChart stages={funnelStages} unit="Leads" />
      </ChartFrame>

      {/* 2. Funnel Leakage Waterfall */}
      <FunnelLeakageWaterfall />

      {/* 3. Quarterly Progression */}
      <ChartFrame
        title="Quartalsverlauf Funnel-Stufen 2025"
        subtitle="Verteilung nach Leads, MQL, SQL und Neukunden je Quartal"
        sourceLabel="Quartalsbericht 2025"
        style={{ overflowX: 'auto' }}
      >
        <SimpleChart config={FUNNEL.chart as any} />
      </ChartFrame>

      <Card padding="0" style={{ overflowX: 'auto' }}>
        <Table columns={FUNNEL.headers.map((h, i) => ({ key: String(i), label: h }))} rows={FUNNEL.rows.map(r => ({ 0: r[0], 1: r[1], 2: r[2], 3: r[3], 4: r[4], 5: r[5], 6: r[6], 7: r[7] }))} />
      </Card>
      <Alert variant="warning" title={FUNNEL.note.title}>{FUNNEL.note.paragraphs[0]}</Alert>
    </div>
  );
}
