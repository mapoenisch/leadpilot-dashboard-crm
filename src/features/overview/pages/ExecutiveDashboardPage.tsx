import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Alert } from '@/components/ui/Alert';
import { SimpleChart, ChartFrame } from '@/components/ui/Charts';
import { LiveKpiCard } from '@/components/liveKpi/LiveKpiCard';
import {
  HERO,
  EXEC_KPIS_1,
  EXEC_KPIS_2,
  CHART_ARR,
  CHART_MRR,
  CHART_QUARTAL,
  CHART_TIER,
  NOTE_EXEC,
} from '@/domain/execData';

export function ExecutiveDashboardPage() {
  const isVorherPreview =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('stage') === 'vorher';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Page Header mit klarer Zeitebenenkennzeichnung */}
      <SectionHeader
        eyebrow={HERO.eyebrow}
        title={HERO.title}
        description={HERO.subtitle}
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <Badge variant="cyan">Ebene A Baseline</Badge>
            <Badge variant="neutral">Stand: 31.12.2025</Badge>
          </div>
        }
      />


      {/* Primäre KPI-Reihe (ARR, Umsatz, EBITDA, Kunden) */}
      <div>
        <div
          style={{
            fontSize: '11px',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            fontWeight: 700,
            color: 'var(--color-text-muted)',
            marginBottom: 'var(--space-3)',
          }}
        >
          Finanzielle & Operative Kern-KPIs (FY 2025)
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 'var(--space-4)',
          }}
        >
          {EXEC_KPIS_1.map((k) => (
            <Card
              key={k.label}
              variant="glass"
              featured={k.highlight}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '140px',
              }}
            >
              <div>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '12.5px', fontWeight: 500 }}>
                  {k.label}
                </div>
                <div
                  style={{
                    color: k.highlight ? 'var(--color-primary)' : 'var(--color-text)',
                    fontFamily: 'var(--font-display)',
                    fontSize: '32px',
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    lineHeight: 1.15,
                    margin: '8px 0 6px',
                  }}
                >
                  {k.value}
                </div>
              </div>
              <div
                style={{
                  color: 'var(--color-text-muted)',
                  fontSize: '11.5px',
                  lineHeight: 1.4,
                  borderTop: '1px solid var(--color-border-soft)',
                  paddingTop: '6px',
                  marginTop: '4px',
                }}
              >
                {k.note}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Ebene C Live-Ist Kennzahl (isoliert, Echtzeit-Feed aus n8n / Supabase) */}
      {!isVorherPreview && (
        <div>
          <div
            style={{
              fontSize: '11px',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              fontWeight: 700,
              color: 'var(--color-success)',
              marginBottom: 'var(--space-3)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <span>Ebene C: Live-Ist Telemetrie (Realtime)</span>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 'var(--space-4)',
            }}
          >
            <LiveKpiCard
              kpiId="pipeline_coverage"
              title="Live Pipeline Coverage"
              description="Echtzeit-Deckungsgrad aus n8n-Live-Feed"
              fallbackUnit="x"
            />
          </div>
        </div>
      )}

      {/* Sekundäre Unit-Economics & Organisation */}
      <div>
        <div
          style={{
            fontSize: '11px',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            fontWeight: 700,
            color: 'var(--color-text-muted)',
            marginBottom: 'var(--space-3)',
          }}
        >
          Unit Economics & Skalierungs-Effizienz
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 'var(--space-4)',
          }}
        >
          {EXEC_KPIS_2.map((k) => (
            <Card
              key={k.label}
              variant="glass"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '120px',
              }}
            >
              <div>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '12px', fontWeight: 500 }}>
                  {k.label}
                </div>
                <div
                  style={{
                    color: 'var(--color-text)',
                    fontFamily: 'var(--font-display)',
                    fontSize: '24px',
                    fontWeight: 600,
                    margin: '6px 0 4px',
                  }}
                >
                  {k.value}
                </div>
              </div>
              <div
                style={{
                  color: 'var(--color-text-muted)',
                  fontSize: '11.5px',
                  lineHeight: 1.35,
                }}
              >
                {k.note}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Charts Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: 'var(--space-5)',
        }}
      >
        <ChartFrame
          title="ARR-Entwicklung (2024 – 2025)"
          subtitle="Historischer Verlauf des Annual Recurring Revenue"
          sourceLabel="Ebene A Baseline"
        >
          <SimpleChart config={CHART_ARR as any} />
        </ChartFrame>

        <ChartFrame
          title="MRR-Verteilung nach Paketen"
          subtitle="Umsatzbeitrag nach Starter, Growth und Pro"
          sourceLabel="Stammdaten 2025"
        >
          <SimpleChart config={CHART_MRR as any} />
        </ChartFrame>

        <ChartFrame
          title="Quartalsentwicklung 2025"
          subtitle="Q1–Q4 Erlös- und Kostenentwicklung im Jahresverlauf"
          sourceLabel="GuV 2025"
        >
          <SimpleChart config={CHART_QUARTAL as any} />
        </ChartFrame>

        <ChartFrame
          title="Kundensektoren DACH"
          subtitle="Verteilung der aktiven Kundenbasis nach Zielbranchen"
          sourceLabel="CRM Baseline"
        >
          <SimpleChart config={CHART_TIER as any} />
        </ChartFrame>
      </div>

      {/* Executive Summary Callout */}
      <Card variant="glass" padding="var(--space-5)">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
          <Badge variant="cyan">Executive Summary</Badge>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '17px', color: 'var(--color-text)' }}>
            {NOTE_EXEC.title}
          </h3>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', fontSize: '13.5px', lineHeight: 1.6, color: 'var(--color-text)' }}>
          {NOTE_EXEC.paragraphs.map((p, i) => (
            <p key={i} style={{ margin: 0 }}>
              {p}
            </p>
          ))}
        </div>
      </Card>
    </div>
  );
}
