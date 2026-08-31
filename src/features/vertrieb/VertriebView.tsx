import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';
import { Alert } from '../../components/ui/Alert';
import { SimpleChart } from '../../components/ui/Charts';
import { FUNNEL, SLA, KANAELE, MBUDGET, BRAND, CONTENT, TOOLS, PLANUNG, KAMPAGNE } from '../../domain/vertriebData';

export function VertriebView({ activeSubView = 's-funnel' }: { activeSubView?: string }) {
  if (activeSubView === 's-sla') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Vertrieb & Marketing" title="SLA Marketing & Sales" description={SLA.handoff.title} />
        <Card padding="0">
          <Table columns={SLA.handoff.headers.map((h, i) => ({ key: String(i), label: h }))} rows={SLA.handoff.rows.map(r => ({ 0: r[0], 1: r[1] }))} />
        </Card>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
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
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
          <Card>
            <h4 style={{ margin: '0 0 10px' }}>Kanalverteilung (% Neukunden)</h4>
            <SimpleChart config={KANAELE.chartKanal as any} />
          </Card>
          <Card>
            <h4 style={{ margin: '0 0 10px' }}>CAC nach Kanal (€)</h4>
            <SimpleChart config={KANAELE.chartRoi as any} />
          </Card>
        </div>
        <Card padding="0">
          <Table columns={KANAELE.headers.map((h, i) => ({ key: String(i), label: h }))} rows={KANAELE.rows.map(r => ({ 0: r[0], 1: r[1], 2: r[2], 3: r[3], 4: r[4], 5: r[5], 6: r[6] }))} />
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-mbudget') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Vertrieb & Marketing" title="Marketing-Budget & ROI" description="Soll/Ist Budget-Vergleich." />
        
        <Card>
          <h4 style={{ margin: '0 0 10px', fontFamily: 'var(--font-display)', fontSize: '16px' }}>Budget vs. Ist nach Kanal (€)</h4>
          <SimpleChart config={MBUDGET.chartSpend as any} />
        </Card>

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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)' }}>
          {BRAND.metrics.map((m) => (
            <Card key={m.label}>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{m.label}</div>
              <div style={{ fontSize: '24px', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-primary)', marginTop: '4px' }}>{m.val}</div>
            </Card>
          ))}
        </div>
        <Card>
          <h4 style={{ margin: '0 0 10px', fontFamily: 'var(--font-display)', fontSize: '16px' }}>Wachstum Besucher, Follower & Abonnenten (2025)</h4>
          <SimpleChart config={BRAND.chart as any} />
        </Card>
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
        
        {/* Charts Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
          <Card>
            <h4 style={{ margin: '0 0 10px', fontFamily: 'var(--font-display)', fontSize: '16px' }}>Marketing-Budget 6-Monats-Planung H2 2026 (€)</h4>
            <SimpleChart config={PLANUNG.chartPlanbudget as any} />
          </Card>
          <Card>
            <h4 style={{ margin: '0 0 10px', fontFamily: 'var(--font-display)', fontSize: '16px' }}>Marketing-Ziel-KPIs (Basis 2025 vs. Ziel Jan 2027)</h4>
            <SimpleChart config={PLANUNG.chartPlankpi as any} />
          </Card>
        </div>

        <Card padding="0">
          <Table columns={[{ key: 'name', label: 'Initiative' }, { key: 'budget', label: 'Budget' }, { key: 'target', label: 'Zielsetzung' }]} rows={PLANUNG.initiatives} />
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-kampagne') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Vertrieb & Marketing" title={KAMPAGNE.title} description={KAMPAGNE.summary} />
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
          {KAMPAGNE.kpis.map((k) => (
            <Card key={k.label}>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{k.label}</div>
              <div style={{ fontSize: '26px', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-primary)', marginTop: '4px' }}>{k.val}</div>
            </Card>
          ))}
        </div>

        <Card>
          <h4 style={{ margin: '0 0 10px', fontFamily: 'var(--font-display)', fontSize: '16px' }}>Kampagnenbudget-Verteilung Connect (€ 2.500 gesamt)</h4>
          <SimpleChart config={KAMPAGNE.chartKampbudget as any} />
        </Card>
      </div>
    );
  }

  // Default: s-funnel
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Vertrieb & Marketing" title="Sales Funnel 2025" description="Conversion-Raten über alle Trichterstufen." />
      <Card>
        <h4 style={{ margin: '0 0 10px' }}>Funnel Stufen 2025</h4>
        <SimpleChart config={FUNNEL.chart as any} />
      </Card>
      <Card padding="0">
        <Table columns={FUNNEL.headers.map((h, i) => ({ key: String(i), label: h }))} rows={FUNNEL.rows.map(r => ({ 0: r[0], 1: r[1], 2: r[2], 3: r[3], 4: r[4], 5: r[5], 6: r[6], 7: r[7] }))} />
      </Card>
      <Alert variant="warning" title={FUNNEL.note.title}>{FUNNEL.note.paragraphs[0]}</Alert>
    </div>
  );
}
