import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Table } from '@/components/ui/Table';
import { Alert } from '@/components/ui/Alert';
import { HIGHLIGHTS_GOOD_ROWS, HIGHLIGHTS_BAD_ROWS, NOTE_HIGHLIGHTS } from '@/domain/execData';

export function YearHighlightsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SectionHeader
        eyebrow="Performance"
        title="Jahres-Highlights 2025"
        description="Gewinne und operative Herausforderungen im Jahresrückblick."
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <Badge variant="cyan">FY 2025</Badge>
            <Badge variant="neutral">Ebene A Review</Badge>
          </div>
        }
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 'var(--space-5)' }}>
        {/* Top Erfolge Card */}
        <Card variant="glass" padding="0">
          <div
            style={{
              padding: 'var(--space-4) var(--space-5)',
              borderBottom: '1px solid var(--color-border-soft)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <span style={{ fontSize: '16px' }}>🎯</span>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '16px', color: 'var(--color-text)' }}>
                Top Erfolge 2025
              </h3>
            </div>
            <Badge variant="mint">Erreicht</Badge>
          </div>

          <Table
            columns={[
              {
                key: '0',
                label: 'Kategorie',
                render: (r: any) => <span style={{ fontWeight: 600, color: 'var(--color-text)' }}>{r[0]}</span>,
              },
              { key: '1', label: 'Ergebnis' },
            ]}
            rows={HIGHLIGHTS_GOOD_ROWS.map((r) => ({ 0: r[0], 1: r[1] }))}
          />
        </Card>

        {/* Herausforderungen Card */}
        <Card variant="glass" padding="0">
          <div
            style={{
              padding: 'var(--space-4) var(--space-5)',
              borderBottom: '1px solid var(--color-border-soft)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <span style={{ fontSize: '16px' }}>⚡</span>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '16px', color: 'var(--color-text)' }}>
                Operative Herausforderungen
              </h3>
            </div>
            <Badge variant="orange">Fokus 2026</Badge>
          </div>
          <Table
            columns={[
              {
                key: '0',
                label: 'Kategorie',
                render: (r: any) => <span style={{ fontWeight: 600, color: 'var(--color-text)' }}>{r[0]}</span>,
              },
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
