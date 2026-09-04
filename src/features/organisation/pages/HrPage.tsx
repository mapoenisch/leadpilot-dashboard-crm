import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { HR } from '@/domain/organisationData';

export function HrPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', maxWidth: '100%', minWidth: 0 }}>
      {/* 1. Header mit klarem Zeitbezug */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader
          eyebrow="Organisation"
          title="HR-Kennzahlen"
          description="Personalökonomie, Kostenstruktur und operative Kennzahlen (Stand: 31.12.2025)."
        />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">Stand: 31.12.2025</Badge>
          <Badge variant="neutral">Finanzjahr 2025</Badge>
        </div>
      </div>

      {/* 2. Metriken-Grid als V2-GlassCards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 'var(--space-4)',
        }}
      >
        {HR.metrics.map((m: { label: string; val: string }, index: number) => {
          const isTurnover = m.label.includes('Fluktuation');
          const isCost = m.label.includes('Personalaufwand');

          return (
            <Card
              key={index}
              variant="glass"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-2)',
                border: isTurnover
                  ? '1px solid rgba(255, 122, 61, 0.35)'
                  : isCost
                  ? '1px solid rgba(0, 217, 198, 0.35)'
                  : '1px solid var(--color-border)',
                boxShadow: isTurnover
                  ? '0 0 16px rgba(255, 122, 61, 0.05)'
                  : isCost
                  ? '0 0 16px rgba(0, 217, 198, 0.05)'
                  : 'none',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  {m.label}
                </span>
                {isTurnover && <Badge variant="orange">Benchmark-Fokus</Badge>}
                {isCost && <Badge variant="cyan">Kostenblock</Badge>}
              </div>

              <div
                style={{
                  fontSize: '20px',
                  fontWeight: 700,
                  fontFamily: 'var(--font-display)',
                  color: isTurnover ? 'var(--color-secondary)' : 'var(--color-primary)',
                  marginTop: 'var(--space-1)',
                  lineHeight: 1.3,
                  wordBreak: 'break-word',
                }}
              >
                {m.val}
              </div>

              {isTurnover && (
                <p
                  style={{
                    margin: 'var(--space-1) 0 0',
                    fontSize: '12px',
                    color: 'var(--color-text-muted)',
                    lineHeight: 1.4,
                  }}
                >
                  Hinweis: Fluktuationsrate liegt bedingt durch 2 Abgänge über dem angestrebten SaaS-Benchmark von &lt; 10 %.
                </p>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
