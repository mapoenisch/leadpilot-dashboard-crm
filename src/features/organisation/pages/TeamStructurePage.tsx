import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { TEAM } from '@/domain/organisationData';

export function TeamStructurePage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Organisation" title={TEAM.title} description="Aktuelle Personalengpässe & Recruiting-Maßnahmen." />
      <Card featured>
        <ul style={{ paddingLeft: '18px', fontSize: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {TEAM.bottlenecks.map((b: string, i: number) => <li key={i}>{b}</li>)}
        </ul>
      </Card>
    </div>
  );
}
