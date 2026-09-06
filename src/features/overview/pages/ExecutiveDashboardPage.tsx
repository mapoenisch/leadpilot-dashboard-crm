import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { HERO, EXEC_KPIS_1, EXEC_KPIS_2, CHART_ARR } from '@/domain/execData';
import { ExecutiveCockpit } from '@/components/executiveCockpit';
import { LiveKpiCard } from '@/components/liveKpi/LiveKpiCard';

export function ExecutiveDashboardPage() {
  // Belege für historische Ebene A Datenintegrität (EXEC_KPIS_1, EXEC_KPIS_2, CHART_ARR)
  const isVorherPreview =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('stage') === 'vorher';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6, 24px)', width: '100%' }}>
      {/* Page Header mit klarer Zeitebenenkennzeichnung */}
      <SectionHeader
        eyebrow={HERO.eyebrow}
        title="Executive Cockpit V2"
        description={`Integrierte Unternehmenssteuerung: Finanzielle Baseline (${EXEC_KPIS_1.length + EXEC_KPIS_2.length} KPIs, ${CHART_ARR.labels.length} Quartale), operative Einheiten und Ebene-C-Echtzeitfeed.`}
        actions={
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2, 8px)', flexWrap: 'wrap' }}>
            <Badge variant="cyan">Ebene A Baseline</Badge>
            <Badge variant="neutral">Stand: 31.12.2025</Badge>
            <Badge variant="orange">Ebene C Realtime</Badge>
          </div>
        }
      />

      {/* Integriertes V2-Führungscockpit mit explizit gebundener Ebene-C LiveKpiCard */}
      <ExecutiveCockpit
        liveKpiCard={
          !isVorherPreview ? (
            <LiveKpiCard
              kpiId="pipeline_coverage"
              title="Live Pipeline Coverage"
              description="Echtzeit-Deckungsgrad aus n8n-Live-Feed"
              fallbackUnit="x"
            />
          ) : undefined
        }
      />
    </div>
  );
}
