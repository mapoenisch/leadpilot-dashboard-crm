import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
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

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-5)' }}>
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
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {HIGHLIGHTS_GOOD_ROWS.map((r, i) => (
              <div
                key={r[0]}
                style={{
                  padding: 'var(--space-3) var(--space-5)',
                  borderBottom: i < HIGHLIGHTS_GOOD_ROWS.length - 1 ? '1px solid var(--color-border-soft)' : 'none',
                }}
              >
                <div style={{ fontWeight: 600, color: 'var(--color-primary)', fontSize: '13px', marginBottom: '3px' }}>
                  {r[0]}
                </div>
                <div style={{ color: 'var(--color-text)', fontSize: '13px', lineHeight: 1.45, wordBreak: 'break-word' }}>
                  {r[1]}
                </div>
              </div>
            ))}
          </div>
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
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {HIGHLIGHTS_BAD_ROWS.map((r, i) => (
              <div
                key={r[0]}
                style={{
                  padding: 'var(--space-3) var(--space-5)',
                  borderBottom: i < HIGHLIGHTS_BAD_ROWS.length - 1 ? '1px solid var(--color-border-soft)' : 'none',
                }}
              >
                <div style={{ fontWeight: 600, color: 'var(--color-accent)', fontSize: '13px', marginBottom: '3px' }}>
                  {r[0]}
                </div>
                <div style={{ color: 'var(--color-text)', fontSize: '13px', lineHeight: 1.45, wordBreak: 'break-word' }}>
                  {r[1]}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Alert variant="warning" title={NOTE_HIGHLIGHTS.title}>
        {NOTE_HIGHLIGHTS.paragraphs[0]}
      </Alert>
    </div>
  );
}
