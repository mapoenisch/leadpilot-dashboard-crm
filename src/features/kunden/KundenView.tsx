import React from 'react';
import { IcpPage } from './pages/IcpPage';
import { PersonaPage } from './pages/PersonaPage';
import { SegmentsPage } from './pages/SegmentsPage';
import { TopCustomersPage } from './pages/TopCustomersPage';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { EMPATHY, CS } from '@/domain/kundenData';

export interface KundenViewProps {
  activeSubView?: string;
}

export function KundenView({ activeSubView = 's-icp' }: KundenViewProps) {
  if (activeSubView === 's-persona') return <PersonaPage />;
  if (activeSubView === 's-segmente') return <SegmentsPage />;
  if (activeSubView === 's-top10') return <TopCustomersPage />;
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
  return <IcpPage />;
}
