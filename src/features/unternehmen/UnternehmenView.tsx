import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';
import { IDEE, VALUE, HISTORIE, STANDORT } from '../../domain/unternehmenData';

export function UnternehmenView({ activeSubView = 's-idee' }: { activeSubView?: string }) {
  if (activeSubView === 's-value') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Unternehmen" title={VALUE.title} description="Kernvorteile und Markenversprechen." />
        <Card featured>
          <blockquote style={{ fontSize: '16px', fontWeight: 600, color: 'var(--color-primary)', fontStyle: 'italic', margin: 0 }}>
            {VALUE.heroStatement}
          </blockquote>
        </Card>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
          {VALUE.coreBenefits.map((b) => (
            <Card key={b.title}>
              <h4 style={{ margin: '0 0 8px', color: 'var(--color-text)', fontFamily: 'var(--font-display)' }}>{b.title}</h4>
              <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '13.5px' }}>{b.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (activeSubView === 's-historie') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Unternehmen" title={HISTORIE.title} description="Gründung und Meilensteine der LeadPilot GmbH." />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          {HISTORIE.events.map((e) => (
            <Card key={e.title} style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center' }}>
              <div style={{ padding: '8px 16px', background: 'var(--color-primary-soft)', color: 'var(--color-primary)', borderRadius: 'var(--radius-md)', fontWeight: 700, fontSize: '14px', flexShrink: 0 }}>
                {e.date}
              </div>
              <div>
                <h4 style={{ margin: 0, color: 'var(--color-text)', fontSize: '16px' }}>{e.title}</h4>
                <p style={{ margin: '4px 0 0', color: 'var(--color-text-muted)', fontSize: '13.5px' }}>{e.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (activeSubView === 's-standort') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <SectionHeader eyebrow="Unternehmen" title={STANDORT.title} description={STANDORT.address} />
        <Card padding="0">
          <Table columns={[{ key: '0', label: 'Merkmal' }, { key: '1', label: 'Details' }]} rows={STANDORT.details.map(d => ({ 0: d[0], 1: d[1] }))} />
        </Card>
      </div>
    );
  }

  // Default: s-idee
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader eyebrow="Unternehmen" title={IDEE.title} description={IDEE.subtitle} />
      <Card featured>
        {IDEE.paragraphs.map((p, i) => (
          <p key={i} style={{ fontSize: '14.5px', lineHeight: 1.6, color: 'var(--color-text)', marginBottom: i < IDEE.paragraphs.length - 1 ? '16px' : 0 }}>
            {p}
          </p>
        ))}
      </Card>
      <Card>
        <h3 style={{ margin: '0 0 var(--space-4)', fontFamily: 'var(--font-display)', fontSize: '17px' }}>Alleinstellungsmerkmale (USPs)</h3>
        <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '10px', color: 'var(--color-text-muted)' }}>
          {IDEE.usps.map((u, i) => (
            <li key={i} style={{ color: 'var(--color-text)' }}><strong>{u}</strong></li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
