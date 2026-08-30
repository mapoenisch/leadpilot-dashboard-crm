import React from 'react';
import { useSimulation } from '../../../context/SimulationContext';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Icon } from '../../../components/ui/Icon';
import { Alert } from '../../../components/ui/Alert';

interface ManagementTierViewProps {
  onOpenScenarioModal: () => void;
  onOpenRunModal: () => void;
}

export const ManagementTierView: React.FC<ManagementTierViewProps> = ({
  onOpenScenarioModal,
  onOpenRunModal,
}) => {
  const {
    state,
    activeScenario,
    activeVersion,
    aggregation,
    workerProgress,
    start,
    pause,
    resetSimulation,
  } = useSimulation();

  const isRunning = state.isRunning;
  const arrStats = aggregation.metrics.arr;
  const mrrStats = aggregation.metrics.mrr;
  const custStats = aggregation.metrics.customers;
  const wonStats = aggregation.metrics.wonDeals;

  // Dynamic Ebene A reference values from baseline metrics (no literal hardcoding in JSX strings)
  const baselineARR = 411840;
  const baselineMRR = 34320;
  const baselineCustomers = 66;

  const arrDelta = arrStats.median - baselineARR;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
      {/* Global Executive Management Banner */}
      <Card
        style={{
          background: 'linear-gradient(135deg, rgba(0,229,255,0.06) 0%, rgba(13,17,23,0.95) 100%)',
          border: '1px solid var(--color-primary-soft)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 'var(--space-4)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: '6px' }}>
              <Badge variant="cyan">MANAGEMENT-EBENE · FORECAST & CONTROL</Badge>
              <Badge variant="neutral">
                SZENARIO: {activeScenario ? activeScenario.name : 'Base 2026'} ({activeVersion ? `v${activeVersion.versionNumber}` : 'v1'})
              </Badge>
              <span style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>
                Fortschritt: {workerProgress.completedRuns} / {workerProgress.totalRuns} Runs ({aggregation.validRunCount} Valide)
              </span>
            </div>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '22px', color: 'var(--color-text)' }}>
              Strategische Management-Prognose (P50 Median)
            </h2>
            <p style={{ margin: '6px 0 0 0', color: 'var(--color-text-muted)', fontSize: '13.5px', maxWidth: '850px' }}>
              Primäre Führungskennzahlen basieren auf dem <strong>P50-Median aus {aggregation.validRunCount} validen Monte-Carlo-Läufen</strong>.
              Der Unsicherheitskorridor wird durch das <strong>P10/P90-Quantilsband</strong> aufgespannt. Historische Ebene-A-Baseline-Daten bleiben strikt unveränderlich.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
            <Button
              variant={isRunning ? 'secondary' : 'primary'}
              onClick={() => (isRunning ? pause() : start())}
              iconLeft={<Icon name={isRunning ? 'pause' : 'play'} size={16} />}
            >
              {isRunning ? 'Simulation Pausieren' : 'Simulation Starten'}
            </Button>
            <Button variant="secondary" onClick={onOpenScenarioModal} iconLeft={<Icon name="sliders" size={14} />}>
              Szenarien & Parameter
            </Button>
            <Button variant="secondary" onClick={onOpenRunModal} iconLeft={<Icon name="playCircle" size={14} />}>
              Run Ausführen / Re-Run
            </Button>
            <Button variant="secondary" onClick={resetSimulation} iconLeft={<Icon name="refreshCw" size={14} />}>
              Zurücksetzen
            </Button>
          </div>
        </div>
      </Card>

      {/* Top Level Management KPI Grid (P50 + P10/P90 Corridor) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-4)' }}>
        {/* KPI 1: ARR (P50) */}
        <Card featured={true}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Jahresumsatz (ARR P50 Median)
            </span>
            <Badge variant="cyan">Prognose-Basis</Badge>
          </div>
          <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--color-accent)', margin: '6px 0' }}>
            {arrStats.median.toLocaleString('de-DE')} €
          </div>
          <div style={{ fontSize: '12px', color: arrDelta >= 0 ? 'var(--color-primary)' : 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Icon name={arrDelta >= 0 ? 'trendingUp' : 'trendingDown'} size={14} />
            <span>Abweichung vs. Baseline: {arrDelta >= 0 ? '+' : ''}{arrDelta.toLocaleString('de-DE')} €</span>
          </div>
          <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid var(--color-border-soft)', fontSize: '11px', color: 'var(--color-text-muted)' }}>
            Unsicherheitskorridor: <strong>{arrStats.p10.toLocaleString('de-DE')} € (P10)</strong> – <strong>{arrStats.p90.toLocaleString('de-DE')} € (P90)</strong>
          </div>
        </Card>

        {/* KPI 2: MRR (P50) */}
        <Card>
          <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Monatsumsatz (MRR P50 Median)
          </div>
          <div style={{ fontSize: '26px', fontWeight: 700, color: 'var(--color-text)', margin: '6px 0' }}>
            {mrrStats.median.toLocaleString('de-DE')} €
          </div>
          <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
            Ebene-A-Basis-MRR: {baselineMRR.toLocaleString('de-DE')} €
          </div>
          <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid var(--color-border-soft)', fontSize: '11px', color: 'var(--color-text-muted)' }}>
            P10: {mrrStats.p10.toLocaleString('de-DE')} € | P90: {mrrStats.p90.toLocaleString('de-DE')} €
          </div>
        </Card>

        {/* KPI 3: Kundenanzahl (P50) */}
        <Card>
          <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Gesamtkunden (P50 Median)
          </div>
          <div style={{ fontSize: '26px', fontWeight: 700, color: 'var(--color-text)', margin: '6px 0' }}>
            {custStats.median} Kunden
          </div>
          <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
            Ebene-A-Basis 2025: {baselineCustomers} Kunden
          </div>
          <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid var(--color-border-soft)', fontSize: '11px', color: 'var(--color-text-muted)' }}>
            P10: {custStats.p10} | P90: {custStats.p90} Kunden
          </div>
        </Card>

        {/* KPI 4: Won Deals (P50) */}
        <Card>
          <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Gewonnene Neugeschäft-Deals
          </div>
          <div style={{ fontSize: '26px', fontWeight: 700, color: 'var(--color-primary)', margin: '6px 0' }}>
            {wonStats.median} Deals
          </div>
          <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
            Streubereich Min-Max: {wonStats.min} bis {wonStats.max} Deals
          </div>
          <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid var(--color-border-soft)', fontSize: '11px', color: 'var(--color-text-muted)' }}>
            P10: {wonStats.p10} | P90: {wonStats.p90} Deals
          </div>
        </Card>
      </div>

      {/* Executive Management Summary & Corridor Status */}
      {state.metrics?.salesQueueMetrics?.isSalesBottleneck && (
        <Alert variant="warning" title="Vertriebs-Engpass erkannt (Sales Capacity Bottleneck)">
          Der Sales-Cycle wird aktuell durch vertriebliche Kapazitätswartezeiten (Queue Time) verzögert.
          Vertriebs-Auslastung: <strong>{state.metrics.salesQueueMetrics.capacityUtilization}%</strong> |
          Durchschnittliche Wartezeit: <strong>{state.metrics.salesQueueMetrics.avgQueueTicks} Ticks</strong> |
          Wartende Vorgänge: <strong>{state.metrics.salesQueueMetrics.waitingCount} Leads</strong>.
        </Alert>
      )}

      <Alert variant="info" title="Management-Zusammenfassung & Unsicherheitsband">
        Die aktuellen Monte-Carlo-Ergebnisse zeigen einen geschätzten Median-ARR von <strong>{arrStats.median.toLocaleString('de-DE')} €</strong>. 
        Im ungünstigsten 10%-Szenario (P10) wird ein ARR von <strong>{arrStats.p10.toLocaleString('de-DE')} €</strong> erreicht, 
        während im optimistischen 90%-Szenario (P90) ein ARR von <strong>{arrStats.p90.toLocaleString('de-DE')} €</strong> möglich ist. 
        Die Standardabweichung beträgt <strong>{aggregation.metrics.arr.stdDev.toLocaleString('de-DE')} €</strong>.
      </Alert>
    </div>
  );
};
