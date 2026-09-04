import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { TEAM } from '@/domain/organisationData';
import { OrganisationStructure } from '../components/OrganisationStructure';

export function TeamStructurePage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', maxWidth: '100%', minWidth: 0 }}>
      {/* 1. Header mit Zeitbezug */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader
          eyebrow="Organisation"
          title={TEAM.title}
          description="Funktionale Struktur, Führungsspanne und operative Engpassanalyse (Stand: 31.12.2025)."
        />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">Stand: 31.12.2025</Badge>
          <Badge variant="neutral">Ebene A Baseline</Badge>
        </div>
      </div>

      {/* 2. DOM-first Organigramm mit dekorativem WebP-Backdrop */}
      <OrganisationStructure />

      {/* 3. Engpassanalyse & Recruiting-Planung */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
          <div>
            <h2
              style={{
                margin: 0,
                fontSize: '16px',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                color: 'var(--color-text)',
              }}
            >
              Operative Engpässe & Risikofelder
            </h2>
            <p style={{ margin: '2px 0 0', fontSize: '13px', color: 'var(--color-text-muted)' }}>
              Identifizierte Kapazitätsgrenzen und geplante Gegenmaßnahmen
            </p>
          </div>
          <Badge variant="orange">4 Analysefelder</Badge>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-3)', minWidth: 0 }}>
          {TEAM.bottlenecks.map((bottleneck: string, index: number) => {
            const isMeasure = bottleneck.startsWith('Maßnahme:');
            const isSpof = bottleneck.includes('Single Point of Failure');
            const isSales = bottleneck.includes('Sales');
            const isEng = bottleneck.includes('Engineering');

            const badgeVariant = isMeasure ? 'mint' : 'orange';
            const badgeLabel = isMeasure
              ? 'Geplante Maßnahme'
              : isSpof
              ? 'Schlüsselrisiko'
              : isSales
              ? 'Kapazitätsgrenze'
              : isEng
              ? 'Kritischer Engpass'
              : 'Engpass';

            return (
              <Card
                key={index}
                variant="glass"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--space-2)',
                  border: isMeasure
                    ? '1px solid rgba(0, 217, 198, 0.35)'
                    : '1px solid rgba(255, 122, 61, 0.3)',
                  boxShadow: isMeasure
                    ? '0 0 16px rgba(0, 217, 198, 0.05)'
                    : '0 0 16px rgba(255, 122, 61, 0.05)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: isMeasure ? 'var(--color-primary)' : 'var(--color-secondary)',
                    }}
                  >
                    Feld {index + 1}
                  </span>
                  <Badge variant={badgeVariant}>{badgeLabel}</Badge>
                </div>

                <p
                  style={{
                    margin: 0,
                    fontSize: '14px',
                    color: 'var(--color-text)',
                    lineHeight: 1.5,
                    wordBreak: 'break-word',
                  }}
                >
                  {bottleneck}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
