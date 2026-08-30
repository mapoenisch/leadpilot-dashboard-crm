import React from 'react';
import { useSimulation } from '../../../context/SimulationContext';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Table } from '../../../components/ui/Table';

export const DetailTierView: React.FC = () => {
  const { activeVersion, aggregation, runs, events, state } = useSimulation();
  const [selectedRunIds, setSelectedRunIds] = React.useState<string[]>([]);
  const params = activeVersion?.parameters;
  const arrStats = aggregation.metrics.arr;

  // Compute distribution bucket counts for actual run outputs (no fake values!)
  const completedRuns = runs.filter((r) => r.status === 'COMPLETED');
  const arrValues = completedRuns.map((r) => r.finalMetrics?.liveARR || r.finalState?.metrics?.liveARR || 0).sort((a, b) => a - b);

  const toggleRunSelection = (runId: string) => {
    if (selectedRunIds.includes(runId)) {
      setSelectedRunIds(selectedRunIds.filter((id) => id !== runId));
    } else {
      if (selectedRunIds.length >= 5) {
        return; // Strict Max 5 Runs Limit (Decisions 1300–1301)
      }
      setSelectedRunIds([...selectedRunIds, runId]);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
      {/* Header Banner */}
      <Card padding="var(--space-4)">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '18px', color: 'var(--color-text)' }}>
              Detail-Analyse: Zeitreihen, Treiber & Monte-Carlo-Verteilung
            </h3>
            <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: 'var(--color-text-muted)' }}>
              Detaillierte Aufschlüsselung der V1-Steuerungshebel, Simulations-Zeitreihen und Verteilungs-Quantile für Version{' '}
              <strong>{activeVersion ? `v${activeVersion.versionNumber} (${activeVersion.id})` : 'Base 2026'}</strong>.
            </p>
          </div>
          <Badge variant="cyan">{completedRuns.length} Valide Läufe</Badge>
        </div>
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-5)' }}>
        {/* Section 1: Active V1 Growth Driver Parameters */}
        <Card padding="var(--space-5)">
          <h4 style={{ margin: '0 0 var(--space-4) 0', fontSize: '15px', color: 'var(--color-text)' }}>
            Aktive V1-Wachstumstreiber (Parameter Registry)
          </h4>
          {params ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: '6px' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>Marketing-Budget:</span>
                <span style={{ fontWeight: 600, color: 'var(--color-text)' }}>{params.marketingBudgetYearly.toLocaleString('de-DE')} €/Jahr</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: '6px' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>Trial-to-Paid Conversion:</span>
                <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{params.trialToPaidConversion} %</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: '6px' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>Ziel-Churn-Rate:</span>
                <span style={{ fontWeight: 600, color: 'var(--color-text)' }}>{params.churnRateMonthly} % / Monat</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: '6px' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>Sales FTE Kapazität:</span>
                <span style={{ fontWeight: 600, color: 'var(--color-text)' }}>{params.salesRepCount} FTE</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: '6px' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>CS FTE Kapazität:</span>
                <span style={{ fontWeight: 600, color: 'var(--color-text)' }}>{params.csRepCount} FTE</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: '6px' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>Sales Zyklus Dauer:</span>
                <span style={{ fontWeight: 600, color: 'var(--color-text)' }}>{params.salesCycleDays} Tage</span>
              </div>

              {/* Channel Mix Breakdown */}
              <div style={{ marginTop: '8px' }}>
                <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: 600 }}>Kanal-Mix (Proportional Normalisiert):</span>
                <div style={{ display: 'flex', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
                  <Badge variant="cyan">LinkedIn: {params.channelMix.linkedIn}%</Badge>
                  <Badge variant="mint">SEO: {params.channelMix.seo}%</Badge>
                  <Badge variant="orange">Partner: {params.channelMix.partner}%</Badge>
                  <Badge variant="neutral">Webinar: {params.channelMix.webinar}%</Badge>
                  <Badge variant="neutral">Outbound: {params.channelMix.outbound}%</Badge>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Keine Parameterdaten verfügbar.</div>
          )}
        </Card>

        {/* Section 2: Monte Carlo Run Distribution Analysis */}
        <Card padding="var(--space-5)">
          <h4 style={{ margin: '0 0 var(--space-4) 0', fontSize: '15px', color: 'var(--color-text)' }}>
            Monte-Carlo Verteilungsanalyse (Echte Run-Werte)
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: '6px' }}>
              <span style={{ color: 'var(--color-text-muted)' }}>Minimum (Worst Case):</span>
              <span style={{ fontWeight: 600, color: '#f87171' }}>{arrStats.min.toLocaleString('de-DE')} €</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: '6px' }}>
              <span style={{ color: 'var(--color-text-muted)' }}>P10 Quantil (10th Percentile):</span>
              <span style={{ fontWeight: 600, color: '#fb923c' }}>{arrStats.p10.toLocaleString('de-DE')} €</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: '6px' }}>
              <span style={{ color: 'var(--color-text-muted)' }}>P50 Median (Hauptprognose):</span>
              <span style={{ fontWeight: 700, color: 'var(--color-accent)' }}>{arrStats.median.toLocaleString('de-DE')} €</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: '6px' }}>
              <span style={{ color: 'var(--color-text-muted)' }}>Mittelwert (Mean):</span>
              <span style={{ fontWeight: 600, color: 'var(--color-text)' }}>{arrStats.mean.toLocaleString('de-DE')} €</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: '6px' }}>
              <span style={{ color: 'var(--color-text-muted)' }}>P90 Quantil (90th Percentile):</span>
              <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{arrStats.p90.toLocaleString('de-DE')} €</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: '6px' }}>
              <span style={{ color: 'var(--color-text-muted)' }}>Maximum (Best Case):</span>
              <span style={{ fontWeight: 600, color: '#4ade80' }}>{arrStats.max.toLocaleString('de-DE')} €</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '6px' }}>
              <span style={{ color: 'var(--color-text-muted)' }}>Standardabweichung (StdDev):</span>
              <span style={{ fontWeight: 600, color: 'var(--color-text-muted)' }}>{arrStats.stdDev.toLocaleString('de-DE')} €</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Section 3: Aggregated KPI Time Series (P50 Median & P10-P90 Corridor) */}
      <Card padding="var(--space-5)">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
          <div>
            <h4 style={{ margin: 0, fontSize: '15px', color: 'var(--color-text)' }}>
              KPI-Zeitreihenaggregation (P50 Median & P10–P90 Unsicherheitskorridor)
            </h4>
            <p style={{ margin: '2px 0 0 0', fontSize: '12.5px', color: 'var(--color-text-muted)' }}>
              Vollständiger Simulationszeitraum von Tick 0 (01.01.2026 Baseline) bis Tick #{state.tickCount || 50}. Ebene A (31.12.2025) als unveränderlicher Ausgangspunkt.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <Badge variant="mint">Ebene A Baseline: 411.840 € ARR</Badge>
            {completedRuns.length < 3 && (
              <Badge variant="orange">⚠️ Geringe Run-Anzahl ({completedRuns.length})</Badge>
            )}
          </div>
        </div>

        {/* Time Series Data Points Table / Summary */}
        {aggregation.metrics.timeSeries && aggregation.metrics.timeSeries.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ overflowX: 'auto', maxHeight: '300px', border: '1px solid var(--color-border-soft)', borderRadius: 'var(--radius-sm)' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12.5px', textAlign: 'left' }}>
                <thead>
                  <tr style={{ background: 'var(--color-bg-deep)', borderBottom: '1px solid var(--color-border-soft)' }}>
                    <th style={{ padding: '8px 12px', color: 'var(--color-text-muted)' }}>Tick / Datum</th>
                    <th style={{ padding: '8px 12px', color: '#fb923c' }}>P10 Korridor (ARR)</th>
                    <th style={{ padding: '8px 12px', color: 'var(--color-accent)', fontWeight: 700 }}>P50 Median (ARR)</th>
                    <th style={{ padding: '8px 12px', color: 'var(--color-primary)' }}>P90 Korridor (ARR)</th>
                    <th style={{ padding: '8px 12px', color: 'var(--color-text-muted)' }}>Mean (ARR)</th>
                    <th style={{ padding: '8px 12px', color: 'var(--color-text-dim)' }}>StdDev</th>
                  </tr>
                </thead>
                <tbody>
                  {aggregation.metrics.timeSeries.map((pt) => (
                    <tr key={pt.tick} style={{ borderBottom: '1px solid var(--color-border-soft)' }}>
                      <td style={{ padding: '6px 12px', fontWeight: 600, color: 'var(--color-text)' }}>
                        Tick #{pt.tick} ({pt.simulatedDate})
                      </td>
                      <td style={{ padding: '6px 12px', color: '#fb923c', fontWeight: 500 }}>
                        {pt.metrics.arr.p10.toLocaleString('de-DE')} €
                      </td>
                      <td style={{ padding: '6px 12px', color: 'var(--color-accent)', fontWeight: 700 }}>
                        {pt.metrics.arr.median.toLocaleString('de-DE')} €
                      </td>
                      <td style={{ padding: '6px 12px', color: 'var(--color-primary)', fontWeight: 500 }}>
                        {pt.metrics.arr.p90.toLocaleString('de-DE')} €
                      </td>
                      <td style={{ padding: '6px 12px', color: 'var(--color-text-muted)' }}>
                        {pt.metrics.arr.mean.toLocaleString('de-DE')} €
                      </td>
                      <td style={{ padding: '6px 12px', color: 'var(--color-text-dim)' }}>
                        {pt.metrics.arr.stdDev.toLocaleString('de-DE')} €
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Individual Run Overlay (Max 5) */}
            {completedRuns.length > 0 && (
              <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid var(--color-border-soft)' }}>
                <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-muted)', marginRight: '8px' }}>
                  Einzel-Run Overlays (Maximal 5 Läufe):
                </span>
                <div style={{ display: 'flex', gap: '8px', marginTop: '6px', flexWrap: 'wrap' }}>
                  {completedRuns.slice(0, 5).map((r, idx) => (
                    <Badge key={r.runId} variant="neutral">
                      Run #{idx + 1} ({r.runId.slice(0, 10)}...): {r.finalMetrics?.liveARR.toLocaleString('de-DE')} € ARR
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div style={{ color: 'var(--color-text-muted)', fontSize: '13px', padding: '16px 0' }}>
            Noch keine zeitbasierten Aggregationsdaten vorhanden. Führe Monte-Carlo-Läufe im Audit-Tab aus.
          </div>
        )}
      </Card>

      {/* Section: Sales Capacity, Process Time vs Queue Time Analytics */}
      <Card padding="var(--space-5)">
        <h4 style={{ margin: '0 0 var(--space-4) 0', fontSize: '15px', color: 'var(--color-text)' }}>
          Sales Capacity & Sales Queue Analytics (Process Time vs. Queue Time)
        </h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-4)' }}>
          <div style={{ padding: '12px', background: 'var(--color-bg-deep)', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Vertriebs-Kapazität</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-primary)' }}>
              {params?.salesRepCount ?? 2} FTE ({state.salesQueueProjection?.availableCapacity ?? params?.salesRepCount ?? 2} Slots)
            </div>
            <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
              Auslastung: {state.metrics?.salesQueueMetrics?.capacityUtilization ?? 0}%
            </div>
          </div>

          <div style={{ padding: '12px', background: 'var(--color-bg-deep)', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Prozesszeit (Process Time)</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-text)' }}>
              {state.salesQueueProjection?.avgProcessTicks ?? 1} Ticks
            </div>
            <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
              Effektive Bearbeitungsdauer
            </div>
          </div>

          <div style={{ padding: '12px', background: 'var(--color-bg-deep)', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Wartezeit (Queue Time)</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: state.metrics?.salesQueueMetrics?.isSalesBottleneck ? 'var(--color-warning)' : 'var(--color-accent)' }}>
              {state.salesQueueProjection?.avgQueueTicks ?? 0} Ticks
            </div>
            <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
              Max. Wartezeit: {state.salesQueueProjection?.maxQueueTicks ?? 0} Ticks
            </div>
          </div>

          <div style={{ padding: '12px', background: 'var(--color-bg-deep)', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Total Sales Cycle</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-text)' }}>
              {(state.salesQueueProjection?.avgProcessTicks ?? 1) + (state.salesQueueProjection?.avgQueueTicks ?? 0)} Ticks
            </div>
            <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
              = Process Time + Queue Time
            </div>
          </div>
        </div>
      </Card>

      {/* Section: Customer Success Health & CS Queue Analytics */}
      <Card padding="var(--space-5)">
        <h4 style={{ margin: '0 0 var(--space-4) 0', fontSize: '15px', color: 'var(--color-text)' }}>
          Customer Success Health & CS Queue Analytics (Decisions 1374-1398)
        </h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-4)' }}>
          <div style={{ padding: '12px', background: 'var(--color-bg-deep)', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Ø Customer Health</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: (state.metrics?.customerHealthMetrics?.avgHealthScore ?? 75) < 50 ? 'var(--color-warning)' : 'var(--color-primary)' }}>
              {state.metrics?.customerHealthMetrics?.avgHealthScore ?? 75} / 100
            </div>
            <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
              Gefährdet (&lt; 50): {state.metrics?.customerHealthMetrics?.atRiskCustomerCount ?? 0}
            </div>
          </div>

          <div style={{ padding: '12px', background: 'var(--color-bg-deep)', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>CS Kapazität & Auslastung</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-text)' }}>
              {params?.csRepCount ?? 2} FTE ({state.csQueueProjection?.availableCapacity ?? params?.csRepCount ?? 2} Slots)
            </div>
            <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
              Auslastung: {state.metrics?.csQueueMetrics?.capacityUtilization ?? 0}%
            </div>
          </div>

          <div style={{ padding: '12px', background: 'var(--color-bg-deep)', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>CS Queue vs Process Time</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: state.metrics?.csQueueMetrics?.isCSBottleneck ? 'var(--color-warning)' : 'var(--color-accent)' }}>
              {state.csQueueProjection?.avgQueueTicks ?? 0} Ticks Queue / {state.csQueueProjection?.avgProcessTicks ?? 1} Ticks Process
            </div>
            <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
              Max CS Wartezeit: {state.csQueueProjection?.maxQueueTicks ?? 0} Ticks
            </div>
          </div>

          <div style={{ padding: '12px', background: 'var(--color-bg-deep)', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Churn-Ursachen Breakdown</div>
            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text)', marginTop: '4px' }}>
              Gekündigt: {state.metrics?.customerHealthMetrics?.churnedCustomerCount ?? 0}
            </div>
            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
              Health: {state.metrics?.customerHealthMetrics?.churnCausesBreakdown?.HEALTH_PROBLEM ?? 0} | CS Kapazität: {state.metrics?.customerHealthMetrics?.churnCausesBreakdown?.CS_CAPACITY ?? 0} | Basis: {state.metrics?.customerHealthMetrics?.churnCausesBreakdown?.BASELINE_CHURN ?? 0}
            </div>
          </div>
        </div>
      </Card>

      {/* Section: Financial Analysis & P&L Card (Auftrag 011) */}
      <Card padding="var(--space-5)">
        <h4 style={{ margin: '0 0 var(--space-4) 0', fontSize: '15px', color: 'var(--color-text)' }}>
          Financial Analysis & P&L Model (Gross/Net Revenue, Headcount OPEX, EBITDA, Cash Flow)
        </h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-4)' }}>
          <div style={{ padding: '12px', background: 'var(--color-bg-deep)', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Umsatz (Gross & Net Revenue)</div>
            <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-primary)' }}>
              Net: {(aggregation.metrics.financialMetrics?.netRevenue.median ?? state.metrics?.financialMetrics?.netRevenue ?? 0).toLocaleString('de-DE')} €
            </div>
            <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
              Gross: {(aggregation.metrics.financialMetrics?.grossRevenue.median ?? state.metrics?.financialMetrics?.grossRevenue ?? 0).toLocaleString('de-DE')} € | Churn Loss: {(state.metrics?.financialMetrics?.churnLoss ?? 0).toLocaleString('de-DE')} €
            </div>
          </div>

          <div style={{ padding: '12px', background: 'var(--color-bg-deep)', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Headcount & Operational OPEX</div>
            <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-text)' }}>
              Total OPEX: {(aggregation.metrics.financialMetrics?.totalOpex.median ?? state.metrics?.financialMetrics?.totalOpex ?? 0).toLocaleString('de-DE')} €
            </div>
            <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
              Sales Headcount: {(state.metrics?.financialMetrics?.salesHeadcountCost ?? 0).toLocaleString('de-DE')} € | CS Headcount: {(state.metrics?.financialMetrics?.csHeadcountCost ?? 0).toLocaleString('de-DE')} €
            </div>
          </div>

          <div style={{ padding: '12px', background: 'var(--color-bg-deep)', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>EBITDA & Operating Margin</div>
            <div style={{ fontSize: '18px', fontWeight: 700, color: (aggregation.metrics.financialMetrics?.ebitda.median ?? state.metrics?.financialMetrics?.ebitda ?? 0) < 0 ? 'var(--color-warning)' : 'var(--color-accent)' }}>
              {(aggregation.metrics.financialMetrics?.ebitda.median ?? state.metrics?.financialMetrics?.ebitda ?? 0).toLocaleString('de-DE')} € ({(aggregation.metrics.financialMetrics?.operatingMargin.median ?? state.metrics?.financialMetrics?.operatingMargin ?? 0)}%)
            </div>
            <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
              P10: {(aggregation.metrics.financialMetrics?.ebitda.p10 ?? state.metrics?.financialMetrics?.ebitda ?? 0).toLocaleString('de-DE')} € | P90: {(aggregation.metrics.financialMetrics?.ebitda.p90 ?? state.metrics?.financialMetrics?.ebitda ?? 0).toLocaleString('de-DE')} €
            </div>
          </div>

          <div style={{ padding: '12px', background: 'var(--color-bg-deep)', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>CAC & Cash Flow</div>
            <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-text)' }}>
              CAC: {(aggregation.metrics.financialMetrics?.cac.median ?? state.metrics?.financialMetrics?.cac ?? 0).toLocaleString('de-DE')} €
            </div>
            <div style={{ fontSize: '11.5px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
              Net Cash Flow: {(aggregation.metrics.financialMetrics?.netCashFlow.median ?? state.metrics?.financialMetrics?.netCashFlow ?? 0).toLocaleString('de-DE')} € | Kumuliert: {(aggregation.metrics.financialMetrics?.cumulativeCashFlow.median ?? state.metrics?.financialMetrics?.cumulativeCashFlow ?? 0).toLocaleString('de-DE')} €
            </div>
          </div>
        </div>
      </Card>

      {/* Section: Multi-Run Analytics & Individual Path Selector (Decisions 1300–1303) */}
      <Card padding="var(--space-5)">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
          <div>
            <h4 style={{ margin: 0, fontSize: '15px', color: 'var(--color-text)' }}>
              Einzel-Run-Selektor & Pfad-Overlay (Max. 5 Einzel-Runs)
            </h4>
            <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
              Wähle bis zu 5 Ausführungen aus, um deren individuelle Trajektorie getrennt von P10/P50/P90 im Detail-Overlay zu analysieren.
            </div>
          </div>
          <Badge variant={selectedRunIds.length === 5 ? 'orange' : 'cyan'}>
            {selectedRunIds.length} / 5 RUNS GEWÄHLT
          </Badge>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
          {completedRuns.slice(0, 10).map((r) => {
            const isSelected = selectedRunIds.includes(r.runId);
            return (
              <button
                key={r.runId}
                onClick={() => toggleRunSelection(r.runId)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-sm)',
                  border: isSelected ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
                  background: isSelected ? 'rgba(0,229,255,0.12)' : 'var(--color-bg-deep)',
                  color: isSelected ? 'var(--color-primary)' : 'var(--color-text-muted)',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: isSelected ? 600 : 400,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span>Run {r.runId.slice(-6)}</span>
                <span style={{ fontSize: '11px', opacity: 0.8 }}>({(r.finalMetrics?.liveARR || 0).toLocaleString('de-DE')} €)</span>
              </button>
            );
          })}
        </div>

        {selectedRunIds.length > 0 && (
          <div style={{ padding: '12px', background: 'var(--color-bg-deep)', borderRadius: 'var(--radius-sm)', fontSize: '12.5px' }}>
            <div style={{ fontWeight: 600, color: 'var(--color-text)', marginBottom: '6px' }}>Ausgewählte Einzel-Pfade ({selectedRunIds.length}):</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {selectedRunIds.map((id) => {
                const targetRun = completedRuns.find((r) => r.runId === id);
                if (!targetRun) return null;
                return (
                  <div key={id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border-soft)', paddingBottom: '4px' }}>
                    <span style={{ fontFamily: 'monospace', color: 'var(--color-primary)' }}>{id}</span>
                    <span style={{ color: 'var(--color-text-muted)' }}>
                      ARR: {(targetRun.finalMetrics?.liveARR || 0).toLocaleString('de-DE')} € | Kunden: {targetRun.finalMetrics?.liveCustomers || 0} | Deals: {targetRun.finalMetrics?.liveWonDeals || 0}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </Card>

      {/* Section 4: Live Simulation Stream & Ticker */}
      <Card padding="var(--space-5)">
        <h4 style={{ margin: '0 0 var(--space-4) 0', fontSize: '15px', color: 'var(--color-text)' }}>
          Aktueller Simulations-Event-Stream (Tick #{state.tickCount})
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '240px', overflowY: 'auto' }}>
          {events.slice(0, 15).map((evt) => (
            <div
              key={evt.id}
              style={{
                padding: '8px 12px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--color-bg-deep)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '12.5px',
              }}
            >
              <div>
                <span style={{ fontWeight: 700, color: 'var(--color-primary)', marginRight: '8px' }}>Tick #{evt.tick}</span>
                <span style={{ color: 'var(--color-text)', fontWeight: 600, marginRight: '8px' }}>{evt.title}:</span>
                <span style={{ color: 'var(--color-text-muted)' }}>{evt.details}</span>
              </div>
              <span style={{ fontSize: '11px', color: 'var(--color-text-dim)' }}>{evt.timestamp}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
