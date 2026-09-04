import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { HEADCOUNT, HR, TEAM } from '@/domain/organisationData';
import { OrganisationScaffold } from './components/OrganisationScaffold';
import { PeopleHealthRail } from './components/PeopleHealthRail';
import { CapacityNetwork } from './components/CapacityNetwork';
import { RoleLegend } from './components/RoleLegend';

export function OrganisationView({ activeSubView = 's-headcount' }: { activeSubView?: string }) {
  if (activeSubView === 's-hr') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Organisation" title="HR-Kennzahlen" description="Mitarbeiterzufriedenheit und Bindung." />
        <PeopleHealthRail />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-4)' }}>
          {HR.metrics.map((m: { label: string; val: string }) => (
            <Card key={m.label} style={{ minWidth: 0, overflowWrap: 'anywhere', wordBreak: 'break-word' }}>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', overflowWrap: 'anywhere' }}>{m.label}</div>
              <div style={{ fontSize: '18px', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-primary)', marginTop: '4px', overflowWrap: 'anywhere', wordBreak: 'break-word' }}>{m.val}</div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (activeSubView === 's-team') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Organisation" title={TEAM.title} description="Aktuelle Personalengpässe & Recruiting-Maßnahmen." />
        <CapacityNetwork />
        <RoleLegend />
        <Card featured style={{ overflowWrap: 'anywhere' }}>
          <ul style={{ paddingLeft: '18px', fontSize: '14px', display: 'flex', flexDirection: 'column', gap: '10px', margin: 0 }}>
            {TEAM.bottlenecks.map((b: string, i: number) => (
              <li key={i} style={{ overflowWrap: 'anywhere' }}>{b}</li>
            ))}
          </ul>
        </Card>
      </div>
    );
  }

  // Default: s-headcount
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Organisation" title="Headcount-Entwicklung" description="Personalzuwachs 2024 – 2025." />
      <OrganisationScaffold />
      <Card padding="0" style={{ overflowX: 'auto' }}>
        <Table columns={[{ key: '0', label: 'Rolle / Abteilung' }, { key: '1', label: 'Stärke' }, { key: '2', label: 'Besetzung' }]} rows={HEADCOUNT.rows.map((r: string[]) => ({ 0: r[0], 1: r[1], 2: r[2] }))} />
      </Card>
    </div>
  );
}
