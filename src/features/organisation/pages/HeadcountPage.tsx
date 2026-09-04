import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SimpleChart, ChartFrame } from '@/components/ui/Charts';
import { HEADCOUNT } from '@/domain/organisationData';

export function HeadcountPage() {
  const regularRows = HEADCOUNT.rows.slice(0, 5);
  const totalRow = HEADCOUNT.rows[5];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', maxWidth: '100%', minWidth: 0 }}>
      {/* 1. Header mit Zeitbezug */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
        <SectionHeader
          eyebrow="Organisation"
          title="Headcount-Entwicklung"
          description="Entwicklung der Mitarbeiterkapazität und Teamstärke (Stand: 31.12.2025)."
        />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          <Badge variant="cyan">Personalbestand 2025</Badge>
          <Badge variant="neutral">Ebene A Baseline</Badge>
        </div>
      </div>

      {/* 2. V2-ChartFrame */}
      <ChartFrame
        title="Headcount nach Funktionsbereichen (FTE)"
        subtitle="Entwicklung der Mitarbeiterzahlen in Dev, Sales, Marketing & Ops"
        sourceLabel="Personalbestand 2025"
      >
        <SimpleChart config={HEADCOUNT.chart as any} />
      </ChartFrame>

      {/* 3. Kapazitätsübersicht & Rollenverteilung */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
          <h2
            style={{
              margin: 0,
              fontSize: '16px',
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              color: 'var(--color-text)',
            }}
          >
            Kapazitätsübersicht & Rollenverteilung
          </h2>
          <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
            Stand 31.12.2025
          </span>
        </div>

        {/* Responsive Einheiten-Liste */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', minWidth: 0 }}>
          {regularRows.map((r: string[], index: number) => {
            const isCritical = r[2].includes('kritisch') || r[2].includes('ausgereizt') || r[2].includes('Lücke');
            return (
              <Card
                key={index}
                variant="glass"
                style={{
                  padding: 'var(--space-3) var(--space-4)',
                  border: isCritical ? '1px solid rgba(255, 122, 61, 0.3)' : '1px solid var(--color-border)',
                }}
              >
                <div className="responsive-kv-row">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 600, fontSize: '14px', color: 'var(--color-text)' }}>
                      {r[0]}
                    </span>
                    <Badge variant="cyan">{r[1]}</Badge>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                    <span style={{ fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: 1.45, wordBreak: 'break-word' }}>
                      {r[2]}
                    </span>
                    {isCritical && <Badge variant="orange">Kapazitätsfokus</Badge>}
                  </div>
                </div>
              </Card>
            );
          })}

          {/* Hervorgehobene Summenzeile */}
          {totalRow && (
            <Card
              variant="glass"
              style={{
                marginTop: 'var(--space-2)',
                padding: 'var(--space-4)',
                background: 'rgba(0, 217, 198, 0.05)',
                border: '1px solid rgba(0, 217, 198, 0.35)',
                boxShadow: '0 0 16px rgba(0, 217, 198, 0.06)',
              }}
            >
              <div className="responsive-kv-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '15px',
                      color: 'var(--color-text)',
                    }}
                  >
                    {totalRow[0]}
                  </span>
                  <Badge variant="mint">{totalRow[1]}</Badge>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                  <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--color-primary)' }}>
                    {totalRow[2]}
                  </span>
                  <Badge variant="neutral">Geplant: +2,0 FTE</Badge>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
