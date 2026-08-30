import React from 'react';
import { useSimulation } from '../../../context/SimulationContext';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Table } from '../../../components/ui/Table';

export const DetailTierView: React.FC = () => {
  const { activeVersion, aggregation, runs, events, state } = useSimulation();
  const params = activeVersion?.parameters;
  const arrStats = aggregation.metrics.arr;

  // Compute distribution bucket counts for actual run outputs (no fake values!)
  const completedRuns = runs.filter((r) => r.status === 'COMPLETED');
  const arrValues = completedRuns.map((r) => r.finalMetrics?.liveARR || r.finalState?.metrics?.liveARR || 0).sort((a, b) => a - b);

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

      {/* Section 3: Live Simulation Stream & Ticker */}
      <Card padding="var(--space-5)">
        <h4 style={{ margin: '0 0 var(--space-4) 0', fontSize: '15px', color: 'var(--color-text)' }}>
          Aktuelle Simulations-Zeitreihe (Tick #{state.tickCount})
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '280px', overflowY: 'auto' }}>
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
