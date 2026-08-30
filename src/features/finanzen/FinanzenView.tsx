import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';
import { GUV, BILANZ, UNIT, BUDGET } from '../../domain/finanzenData';

export function FinanzenView({ activeSubView = 's-guv' }: { activeSubView?: string }) {
  if (activeSubView === 's-bilanz') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Finanzen" title="Bilanz 2025" description="Aktiva und Passiva der LeadPilot GmbH." />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
          <Card padding="0">
            <div style={{ padding: 'var(--space-4)', borderBottom: '1px solid var(--color-border-soft)' }}>
              <h3 style={{ margin: 0, color: 'var(--color-primary)' }}>AKTIVA</h3>
            </div>
            <Table columns={[{ key: '0', label: 'Position' }, { key: '1', label: 'Betrag' }]} rows={BILANZ.aktiva.map(r => ({ 0: r[0], 1: r[1] }))} />
          </Card>
          <Card padding="0">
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
        <SectionHeader eyebrow="Finanzen" title={UNIT.title} description="SaaS Wirtschaftlichkeits-Kennzahlen." />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
          {UNIT.metrics.map((m) => (
            <Card key={m.label} featured>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{m.label}</div>
              <div style={{ fontSize: '26px', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-primary)', marginTop: '4px' }}>{m.val}</div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (activeSubView === 's-budget') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Finanzen" title={BUDGET.title} description="Geplante Ausgaben und Ressourcenverteilung." />
        <Card padding="0">
          <Table columns={[{ key: 'area', label: 'Bereich' }, { key: 'budget', label: 'Budget' }, { key: 'share', label: 'Anteil' }]} rows={BUDGET.allocations} />
        </Card>
      </div>
    );
  }

  // Default: s-guv
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Finanzen" title="Gewinn- und Verlustrechnung (GuV)" description="Geprüfte Finanzergebnisse 2024 – 2026." />
      <Card padding="0">
        <Table columns={GUV.headers.map((h, i) => ({ key: String(i), label: h }))} rows={GUV.rows.map(r => ({ 0: r[0], 1: r[1], 2: r[2], 3: r[3] }))} />
      </Card>
    </div>
  );
}
