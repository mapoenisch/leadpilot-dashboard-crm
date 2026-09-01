import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';
import { Badge } from '../../components/ui/Badge';
import { SimpleChart, ChartFrame } from '../../components/ui/Charts';
import { BUYER_PERSONA_VOLKER } from '../../domain/personaData';
import { ICP_SPECS } from '../../domain/icpData';
import { EMPATHY, SEGMENTE, REGIONEN, TOP10, CS, CHART_SEGMENT } from '../../domain/kundenData';

export function KundenView({ activeSubView = 's-icp' }: { activeSubView?: string }) {
  if (activeSubView === 's-persona') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Kunden" title={`Buyer Persona „${BUYER_PERSONA_VOLKER.name}"`} description="Entscheiderprofil im B2B-Mittelstand." />
        <Card featured style={{ borderLeft: '4px solid var(--color-accent)' }}>
          <h3 style={{ margin: '0 0 8px', color: 'var(--color-accent)', fontFamily: 'var(--font-display)' }}>
            {BUYER_PERSONA_VOLKER.name} ({BUYER_PERSONA_VOLKER.age} J. · {BUYER_PERSONA_VOLKER.role})
          </h3>
          <blockquote style={{ fontStyle: 'italic', color: 'var(--color-primary)', fontSize: '14px', background: 'var(--color-primary-soft)', padding: '12px', borderRadius: 'var(--radius-md)', margin: '12px 0 16px' }}>
            {BUYER_PERSONA_VOLKER.quote}
          </blockquote>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', fontSize: '13.5px' }}>
            <div>
              <strong style={{ color: 'var(--color-text)', display: 'block', marginBottom: '6px' }}>Ziele:</strong>
              <ul style={{ paddingLeft: '18px', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {BUYER_PERSONA_VOLKER.goals.map((g, i) => <li key={i}>{g}</li>)}
              </ul>
            </div>
            <div>
              <strong style={{ color: 'var(--color-text)', display: 'block', marginBottom: '6px' }}>Schmerzpunkte (Pain Points):</strong>
              <ul style={{ paddingLeft: '18px', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {BUYER_PERSONA_VOLKER.painPoints.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-empathy') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Kunden" title={EMPATHY.title} description="Empathy Map & Hero Statement." />
        <Card featured>
          <h3 style={{ margin: '0 0 12px', color: 'var(--color-primary)', fontFamily: 'var(--font-display)' }}>Hero Statement</h3>
          <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-text)' }}>{EMPATHY.heroStatement}</p>
        </Card>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
          {EMPATHY.quadrants.map((q) => (
            <Card key={q.title}>
              <h4 style={{ margin: '0 0 8px', color: 'var(--color-text)', fontFamily: 'var(--font-display)' }}>{q.title}</h4>
              <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '13.5px' }}>{q.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (activeSubView === 's-segmente') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Kunden" title={SEGMENTE.title} description="Branchen und Kundensegmente im Fokus." />
        
        {/* Segment Chart */}
        <ChartFrame
          title="ARR nach Kundensegment"
          subtitle="Umsatzverteilung nach Industrie- und Dienstleistungssektoren"
          sourceLabel="Kundenanalyse 2025"
        >
          <SimpleChart config={CHART_SEGMENT} />
        </ChartFrame>

        <Card padding="0">
          <Table columns={[{ key: 'branche', label: 'Branche' }, { key: 'anteil', label: 'Anteil' }, { key: 'charakter', label: 'Charakteristik' }]} rows={SEGMENTE.rows} />
        </Card>

        {/* Regional Distribution */}
        <Card padding="0">
          <div style={{ padding: 'var(--space-4) var(--space-5)', borderBottom: '1px solid var(--color-border-soft)' }}>
            <h4 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '15px', color: 'var(--color-text)' }}>{REGIONEN.title}</h4>
          </div>
          <Table 
            columns={[
              { key: 'region', label: 'Region / Land' }, 
              { key: 'kunden', label: 'Kunden' }, 
              { key: 'share', label: 'Anteil' }, 
              { key: 'status', label: 'Status' }
            ]} 
            rows={REGIONEN.rows} 
          />
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-top10') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Kunden" title={TOP10.title} description="Die wichtigsten B2B-Referenzkunden der LeadPilot GmbH." />
        <Card padding="0">
          <Table columns={TOP10.headers.map((h, i) => ({ key: String(i), label: h }))} rows={TOP10.rows.map((r) => ({ 0: r[0], 1: r[1], 2: r[2], 3: r[3], 4: r[4] }))} />
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-cs') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Kunden" title={CS.title} description="Retention, Onboarding & Customer Success KPIs." />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)' }}>
          {CS.kpis.map((k) => (
            <Card key={k.label}>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{k.label}</div>
              <div style={{ fontSize: '24px', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-primary)', marginTop: '4px' }}>{k.val}</div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // Default: s-icp
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Kunden" title={ICP_SPECS.title} description="Kriterien für den perfekten Kunden-Fit." />
      <Card featured>
        <h3 style={{ margin: '0 0 12px', color: 'var(--color-primary)', fontFamily: 'var(--font-display)' }}>Firmografische Kriterien</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13.5px' }}>
          {ICP_SPECS.firmografie.map((f) => (
            <div key={f.key} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: '4px' }}>
              <span style={{ color: 'var(--color-text-muted)' }}>{f.key}:</span>
              <strong style={{ color: 'var(--color-text)' }}>{f.value}</strong>
            </div>
          ))}
        </div>
      </Card>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
        <Card>
          <h4 style={{ margin: '0 0 8px', color: 'var(--color-success)' }}>✅ Auslösende Trigger</h4>
          <ul style={{ paddingLeft: '18px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {ICP_SPECS.triggers.map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        </Card>
        <Card>
          <h4 style={{ margin: '0 0 8px', color: 'var(--color-error)' }}>🔴 Ausschlusskriterien (Negative Fit)</h4>
          <ul style={{ paddingLeft: '18px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {ICP_SPECS.exclusion.map((e, i) => <li key={i}>{e}</li>)}
          </ul>
        </Card>
      </div>
    </div>
  );
}
