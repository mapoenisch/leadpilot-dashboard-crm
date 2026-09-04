import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Alert } from '@/components/ui/Alert';
import { HIGHLIGHTS_GOOD_ROWS, HIGHLIGHTS_BAD_ROWS, NOTE_HIGHLIGHTS } from '@/domain/execData';

export function YearHighlightsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader
        eyebrow="Performance"
        title="Jahres-Highlights 2025"
        description="Gewinne und operative Herausforderungen im Rückblick."
      />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
        <Card>
          <h3
            style={{
              margin: '0 0 var(--space-4)',
              color: 'var(--color-success)',
              fontFamily: 'var(--font-display)',
            }}
          >
            ✅ Top Erfolge 2025
          </h3>
          <Table
            columns={[
              { key: '0', label: 'Kategorie' },
              { key: '1', label: 'Ergebnis' },
            ]}
            rows={HIGHLIGHTS_GOOD_ROWS.map((r) => ({ 0: r[0], 1: r[1] }))}
          />
        </Card>
        <Card>
          <h3
            style={{
              margin: '0 0 var(--space-4)',
              color: 'var(--color-error)',
              fontFamily: 'var(--font-display)',
            }}
          >
            ⚠️ Herausforderungen
          </h3>
          <Table
            columns={[
              { key: '0', label: 'Kategorie' },
              { key: '1', label: 'Handlungsbedarf' },
            ]}
            rows={HIGHLIGHTS_BAD_ROWS.map((r) => ({ 0: r[0], 1: r[1] }))}
          />
        </Card>
      </div>
      <Alert variant="warning" title={NOTE_HIGHLIGHTS.title}>
        {NOTE_HIGHLIGHTS.paragraphs[0]}
      </Alert>
    </div>
  );
}
