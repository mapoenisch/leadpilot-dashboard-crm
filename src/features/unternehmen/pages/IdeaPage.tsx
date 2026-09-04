import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { IDEE } from '@/domain/unternehmenData';

export function IdeaPage() {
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
