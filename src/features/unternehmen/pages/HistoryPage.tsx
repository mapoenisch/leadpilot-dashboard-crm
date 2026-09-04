import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { HISTORIE } from '@/domain/unternehmenData';

export function HistoryPage() {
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
