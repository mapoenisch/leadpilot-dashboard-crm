import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { SATZUNG, GESELLSCHAFTER, HANDELSREGISTER, GF_VERTRAG, MIETVERTRAG } from '@/domain/rechtData';

export function RechtView({ activeSubView = 's-satzung' }: { activeSubView?: string }) {
  if (activeSubView === 's-gesellschafter') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Recht & Gründung" title="Gesellschafterliste" description="Beteiligungsverhältnisse der LeadPilot GmbH." />
        <Card padding="0">
          <Table columns={GESELLSCHAFTER.headers.map((h: string, i: number) => ({ key: String(i), label: h }))} rows={GESELLSCHAFTER.rows.map((r: string[]) => ({ 0: r[0], 1: r[1], 2: r[2] }))} />
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-handelsregister') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Recht & Gründung" title={HANDELSREGISTER.title} description="Handelsregisterbekanntmachung." />
        <Card padding="0">
          <Table columns={[{ key: '0', label: 'Merkmal' }, { key: '1', label: 'Details' }]} rows={HANDELSREGISTER.details.map((d: string[]) => ({ 0: d[0], 1: d[1] }))} />
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-gf') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Recht & Gründung" title={GF_VERTRAG.title} description="Anstellungsvertrag der Geschäftsführung." />
        <Card padding="0">
          <Table columns={[{ key: '0', label: 'Bestimmung' }, { key: '1', label: 'Vereinbarung' }]} rows={GF_VERTRAG.details.map((d: string[]) => ({ 0: d[0], 1: d[1] }))} />
        </Card>
      </div>
    );
  }

  if (activeSubView === 's-mietvertrag') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Recht & Gründung" title={MIETVERTRAG.title} description="Standortmietvertrag Leipzig Augustusplatz." />
        <Card padding="0">
          <Table columns={[{ key: '0', label: 'Vertragspunkt' }, { key: '1', label: 'Konditionen' }]} rows={MIETVERTRAG.details.map((d: string[]) => ({ 0: d[0], 1: d[1] }))} />
        </Card>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Recht & Gründung" title={SATZUNG.title} description="Gesellschaftsvertrag Auszug." />
      <Card padding="0">
        <Table columns={[{ key: '0', label: 'Paragraph' }, { key: '1', label: 'Inhalt' }]} rows={SATZUNG.sections.map((s: string[]) => ({ 0: s[0], 1: s[1] }))} />
      </Card>
    </div>
  );
}
