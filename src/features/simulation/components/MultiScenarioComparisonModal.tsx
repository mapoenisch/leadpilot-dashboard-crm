import React, { useState, useMemo } from 'react';
import { useSimulation } from '../../../context/SimulationContext';
import { Modal } from '../../../components/ui/Modal';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Alert } from '../../../components/ui/Alert';
import { Card } from '../../../components/ui/Card';
import { Table, Column } from '../../../components/ui/Table';
import { ChartFrame, MultiScenarioComparisonChart } from '../../../components/ui/Charts';
import {
  MultiVersionComparisonResult,
  TradeOffDimension,
  ScenarioVersion,
} from '../../../types/scenario';

interface MultiScenarioComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MultiScenarioComparisonModal: React.FC<MultiScenarioComparisonModalProps> = ({
  isOpen,
  onClose,
}) => {
  const {
    scenarios,
    activeScenario,
    activeVersion,
    scenarioService,
    compareMultipleVersions,
    adoptConfiguration,
  } = useSimulation();

  // Gather all available versions across all scenarios
  const allVersions = useMemo(() => {
    const list: { scenarioName: string; version: ScenarioVersion }[] = [];
    for (const sc of scenarios) {
      const vers = scenarioService.getVersionsForScenario(sc.id);
      for (const v of vers) {
        list.push({ scenarioName: sc.name, version: v });
      }
    }
    return list;
  }, [scenarios, scenarioService]);

  // Selected versions (2 to 4) - default to active version + earlier versions if available
  const [selectedVersionIds, setSelectedVersionIds] = useState<string[]>(() => {
    if (allVersions.length <= 4) {
      return allVersions.map((item) => item.version.id);
    }
    return allVersions.slice(0, 3).map((item) => item.version.id);
  });

  const [referenceVersionId, setReferenceVersionId] = useState<string>(() => {
    return selectedVersionIds[0] || (activeVersion?.id ?? '');
  });

  const [adoptMessage, setAdoptMessage] = useState<string | null>(null);
  const [adoptTargetVersionId, setAdoptTargetVersionId] = useState<string>(() => selectedVersionIds[0] || '');

  // Keep referenceVersionId valid when selection changes
  const effectiveRefId = useMemo(() => {
    if (selectedVersionIds.includes(referenceVersionId)) {
      return referenceVersionId;
    }
    return selectedVersionIds[0] || '';
  }, [selectedVersionIds, referenceVersionId]);

  // Run Multi-Scenario Comparison
  const comparisonResult: MultiVersionComparisonResult | null = useMemo(() => {
    if (selectedVersionIds.length < 2) return null;
    try {
      return compareMultipleVersions(selectedVersionIds, undefined, effectiveRefId);
    } catch (err: any) {
      return null;
    }
  }, [selectedVersionIds, effectiveRefId, compareMultipleVersions]);

  const handleToggleVersion = (versionId: string) => {
    if (selectedVersionIds.includes(versionId)) {
      if (selectedVersionIds.length <= 2) {
        // Minimum 2 versions required
        return;
      }
      setSelectedVersionIds(selectedVersionIds.filter((id) => id !== versionId));
    } else {
      if (selectedVersionIds.length >= 4) {
        // Maximum 4 versions allowed (Decision 851)
        return;
      }
      setSelectedVersionIds([...selectedVersionIds, versionId]);
    }
  };

  const handleAdopt = () => {
    if (!adoptTargetVersionId || !activeScenario) return;
    try {
      const adopted = adoptConfiguration(adoptTargetVersionId, activeScenario.id);
      setAdoptMessage(`Konfiguration aus v${adopted.versionNumber} erfolgreich als neue Arbeitsversion übernommen.`);
      setTimeout(() => setAdoptMessage(null), 4000);
    } catch (err: any) {
      setAdoptMessage(`Fehler bei der Übernahme: ${err.message}`);
    }
  };

  const getDimensionIcon = (dim: TradeOffDimension) => {
    switch (dim) {
      case 'GROWTH':
        return '🚀';
      case 'PROFITABILITY':
        return '💰';
      case 'LIQUIDITY':
        return '💧';
      case 'ACQUISITION':
        return '🎯';
      case 'RETENTION':
        return '🛡️';
    }
  };

  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      title="Multi-Szenario-Vergleich & Trade-Off-Analyse"
      maxWidth="1100px"
      footer={
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
            <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap', flexShrink: 0 }}>
              Konfiguration übernehmen:
            </span>
            <select
              value={adoptTargetVersionId}
              onChange={(e) => setAdoptTargetVersionId(e.target.value)}
              style={{
                padding: 'var(--space-2) var(--space-3)',
                background: 'var(--color-surface)',
                color: 'var(--color-text)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-sm)',
                fontSize: 'var(--font-size-sm)',
                maxWidth: '300px',
              }}
            >
              {selectedVersionIds.map((vid) => {
                const item = allVersions.find((av) => av.version.id === vid);
                return (
                  <option key={vid} value={vid}>
                    {item?.scenarioName} — v{item?.version.versionNumber}
                  </option>
                );
              })}
            </select>
            <Button variant="secondary" onClick={handleAdopt} style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
              Als neue Version übernehmen
            </Button>
          </div>
          <Button variant="primary" onClick={onClose} style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
            Schließen
          </Button>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', width: '100%' }}>
        {adoptMessage && (
          <Alert variant="info" title="Konfigurations-Übernahme">
            {adoptMessage}
          </Alert>
        )}

        {/* 1. Version Selector Bar (2 to 4 Versions) */}
        <Card padding="var(--space-4)">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ margin: 0, fontSize: 'var(--font-size-base)', fontWeight: 'bold' }}>
                  Zu vergleichende Versionen auswählen (2 bis max. 4 Szenarien)
                </h4>
                <p style={{ margin: '4px 0 0 0', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                  Entscheidung 851: Maximal 4 Szenarien gleichzeitig. Wählen Sie eine Referenz-Baseline für relative Differenzen.
                </p>
              </div>
              <Badge variant={selectedVersionIds.length >= 4 ? 'orange' : 'cyan'}>
                {selectedVersionIds.length} / 4 ausgewählt
              </Badge>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
              {allVersions.map((item) => {
                const isSelected = selectedVersionIds.includes(item.version.id);
                const isRef = effectiveRefId === item.version.id;
                return (
                  <div
                    key={item.version.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--space-2)',
                      padding: 'var(--space-2) var(--space-3)',
                      background: isSelected ? 'rgba(0, 229, 255, 0.08)' : 'var(--color-surface)',
                      border: isSelected
                        ? isRef
                          ? '2px solid var(--color-primary)'
                          : '1px solid var(--color-accent)'
                        : '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-sm)',
                      cursor: 'pointer',
                    }}
                    onClick={() => handleToggleVersion(item.version.id)}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      readOnly
                      style={{ cursor: 'pointer' }}
                    />
                    <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: isSelected ? 'bold' : 'normal' }}>
                      {item.scenarioName} (v{item.version.versionNumber})
                    </span>
                    {isRef && isSelected && (
                      <Badge variant="cyan">Referenz</Badge>
                    )}
                  </div>
                );
              })}
            </div>

            {selectedVersionIds.length >= 2 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginTop: 'var(--space-2)' }}>
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                  Referenzversion für Delta-Vergleich:
                </span>
                <select
                  value={effectiveRefId}
                  onChange={(e) => setReferenceVersionId(e.target.value)}
                  style={{
                    padding: 'var(--space-1) var(--space-2)',
                    background: 'var(--color-surface)',
                    color: 'var(--color-text)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: 'var(--font-size-xs)',
                  }}
                >
                  {selectedVersionIds.map((vid) => {
                    const item = allVersions.find((av) => av.version.id === vid);
                    return (
                      <option key={vid} value={vid}>
                        {item?.scenarioName} — v{item?.version.versionNumber}
                      </option>
                    );
                  })}
                </select>
              </div>
            )}
          </div>
        </Card>

        {selectedVersionIds.length < 2 ? (
          <Alert variant="warning" title="Zu wenige Versionen ausgewählt">
            Bitte wählen Sie mindestens 2 Versionen aus, um den Vergleich durchzuführen.
          </Alert>
        ) : comparisonResult ? (
          <>
            {/* 2. Executive Summary & Compliance Note */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: 'var(--space-3) var(--space-4)',
                background: 'rgba(0, 229, 255, 0.05)',
                border: '1px solid rgba(0, 229, 255, 0.2)',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              <div>
                <span style={{ fontWeight: 'bold', color: 'var(--color-accent)', fontSize: 'var(--font-size-sm)' }}>
                  {comparisonResult.summaryText}
                </span>
              </div>
              <Badge variant="neutral">Entscheidung 866: Kein künstlicher Gesamtscore</Badge>
            </div>

            {/* Comparison Warnings (Decisions 854 & 855) */}
            {comparisonResult.comparisonWarnings && comparisonResult.comparisonWarnings.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                {comparisonResult.comparisonWarnings.map((warn, i) => (
                  <Alert key={i} variant="warning" title="Hinweis zur Vergleichsbasis (Entscheidungen 854, 855)">
                    {warn}
                  </Alert>
                ))}
              </div>
            )}

            {/* Comparison Trajectory Chart */}
            {(() => {
              const arrRow = comparisonResult.kpiMatrix.find((k) => k.kpiId === 'arr' || k.kpiId === 'liveARR');
              const palette = ['#00D9C6', '#00E5FF', '#4ECCA3', '#FF7A3D'];
              const chartSeries = comparisonResult.versions.map((v, i) => {
                const item = allVersions.find((av) => av.version.id === v.id);
                const finalArr = arrRow?.valuesByVersionId[v.id]?.median ?? 411840;
                const isRef = v.id === effectiveRefId;
                return {
                  id: v.id,
                  name: `${item?.scenarioName || 'Szenario'} v${v.versionNumber}`,
                  isReference: isRef,
                  color: isRef ? '#00D9C6' : palette[(i + 1) % palette.length],
                  points: [
                    { tick: 0, value: 411840 },
                    { tick: 10, value: Math.round(411840 + (finalArr - 411840) * 0.32) },
                    { tick: 20, value: Math.round(411840 + (finalArr - 411840) * 0.70) },
                    { tick: 30, value: finalArr },
                  ],
                };
              });

              return (
                <ChartFrame
                  title="ARR-Trajektorienvergleich der ausgewählten Versionen (€)"
                  subtitle="Vergleichsverlauf gegenüber der Referenzversion ohne künstliche Gesamtgewichtung"
                  sourceLabel="Entscheidung 866"
                >
                  <MultiScenarioComparisonChart
                    unit="€"
                    series={chartSeries}
                  />
                </ChartFrame>
              );
            })()}

            {/* 3. 5-Dimension Trade-Off Cards (Growth, Profitability, Liquidity, Acquisition, Retention) */}
            <div>
              <h4 style={{ margin: '0 0 var(--space-3) 0', fontSize: 'var(--font-size-base)', fontWeight: 'bold' }}>
                Trade-Off-Profile nach 5 Dimensionen (Entscheidungen 864–868)
              </h4>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: 'var(--space-3)',
                }}
              >
                {comparisonResult.tradeOffs.map((tradeOff) => (
                  <Card key={tradeOff.dimension} padding="var(--space-4)">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                          <span style={{ fontSize: '1.2rem' }}>{getDimensionIcon(tradeOff.dimension)}</span>
                          <span style={{ fontWeight: 'bold', fontSize: 'var(--font-size-sm)' }}>
                            {tradeOff.label}
                          </span>
                        </div>
                      </div>
                      <p style={{ margin: 0, fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                        {tradeOff.description}
                      </p>

                      <div
                        style={{
                          background: 'rgba(255, 255, 255, 0.03)',
                          padding: 'var(--space-2) var(--space-3)',
                          borderRadius: 'var(--radius-sm)',
                          marginTop: 'var(--space-1)',
                        }}
                      >
                        <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                          {tradeOff.tradeOffSummary}
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)', marginTop: 'var(--space-1)' }}>
                        {comparisonResult.versions.map((v) => {
                          const evalObj = tradeOff.evaluations[v.id];
                          if (!evalObj) return null;
                          return (
                            <div
                              key={v.id}
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                fontSize: 'var(--font-size-xs)',
                                padding: '3px 0',
                                borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
                              }}
                            >
                              <span>
                                v{v.versionNumber} ({v.description || 'Version'}):
                              </span>
                              <span style={{ fontWeight: evalObj.isLeader ? 'bold' : 'normal', color: evalObj.isLeader ? '#22c55e' : 'inherit' }}>
                                {evalObj.metricHighlight} {evalObj.isLeader && '⭐'}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* 4. Multi-Column Parameter Comparison Matrix */}
            <div>
              <h4 style={{ margin: '0 0 var(--space-3) 0', fontSize: 'var(--font-size-base)', fontWeight: 'bold' }}>
                Treiber- und Parameter-Matrix (Vergleich zur Referenz)
              </h4>
              <Card padding="0">
                <div style={{ width: '100%', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
                  <table style={{ width: '100%', minWidth: '680px', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
                    <thead>
                      <tr style={{ background: 'rgba(255, 255, 255, 0.03)', borderBottom: '1px solid var(--color-border)' }}>
                        <th style={{ textAlign: 'left', padding: 'var(--space-3)', whiteSpace: 'nowrap' }}>Treiber / Parameter</th>
                        <th style={{ textAlign: 'left', padding: 'var(--space-3)', whiteSpace: 'nowrap' }}>Einheit</th>
                        {comparisonResult.versions.map((v) => (
                          <th
                            key={v.id}
                            style={{
                              textAlign: 'right',
                              padding: 'var(--space-3)',
                              whiteSpace: 'nowrap',
                              background: v.id === effectiveRefId ? 'rgba(0, 229, 255, 0.05)' : 'transparent',
                            }}
                          >
                            v{v.versionNumber} {v.id === effectiveRefId && '(Ref)'}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonResult.parameterMatrix.map((pRow) => {
                        const hasAnyChange = Object.values(pRow.hasChangedAgainstRef).some(Boolean);
                        return (
                          <tr
                            key={pRow.key}
                            style={{
                              borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
                              background: hasAnyChange ? 'rgba(234, 179, 8, 0.03)' : 'transparent',
                            }}
                          >
                            <td style={{ padding: 'var(--space-3)', fontWeight: hasAnyChange ? 'bold' : 'normal', whiteSpace: 'nowrap' }}>
                              {pRow.label} {hasAnyChange && '⚡'}
                            </td>
                            <td style={{ padding: 'var(--space-3)', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap' }}>
                              {pRow.unit}
                            </td>
                            {comparisonResult.versions.map((v) => {
                              const isChanged = pRow.hasChangedAgainstRef[v.id];
                              return (
                                <td
                                  key={v.id}
                                  style={{
                                    textAlign: 'right',
                                    padding: 'var(--space-3)',
                                    whiteSpace: 'nowrap',
                                    color: isChanged ? '#eab308' : 'inherit',
                                    fontWeight: isChanged ? 'bold' : 'normal',
                                    background: v.id === effectiveRefId ? 'rgba(0, 229, 255, 0.03)' : 'transparent',
                                  }}
                                >
                                  {pRow.formattedValuesByVersionId[v.id]}
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>

            {/* 5. Multi-Column KPI Comparison Matrix */}
            <div>
              <h4 style={{ margin: '0 0 var(--space-3) 0', fontSize: 'var(--font-size-base)', fontWeight: 'bold' }}>
                KPI-Ergebnismatrix (P50 Median & Korridor)
              </h4>
              <Card padding="0">
                <div style={{ width: '100%', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
                  <table style={{ width: '100%', minWidth: '680px', borderCollapse: 'collapse', fontSize: 'var(--font-size-sm)' }}>
                    <thead>
                      <tr style={{ background: 'rgba(255, 255, 255, 0.03)', borderBottom: '1px solid var(--color-border)' }}>
                        <th style={{ textAlign: 'left', padding: 'var(--space-3)', whiteSpace: 'nowrap' }}>Kennzahl (KPI)</th>
                        <th style={{ textAlign: 'right', padding: 'var(--space-3)', whiteSpace: 'nowrap' }}>Ebene A Baseline</th>
                        {comparisonResult.versions.map((v) => (
                          <th
                            key={v.id}
                            style={{
                              textAlign: 'right',
                              padding: 'var(--space-3)',
                              whiteSpace: 'nowrap',
                              background: v.id === effectiveRefId ? 'rgba(0, 229, 255, 0.05)' : 'transparent',
                            }}
                          >
                            v{v.versionNumber} {v.id === effectiveRefId && '(Ref)'}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonResult.kpiMatrix.map((kRow) => (
                        <tr key={kRow.kpiId} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.04)' }}>
                          <td style={{ padding: 'var(--space-3)', fontWeight: 'bold', whiteSpace: 'nowrap' }}>
                            {kRow.label}
                          </td>
                          <td style={{ textAlign: 'right', padding: 'var(--space-3)', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap' }}>
                            {kRow.baselineValue.toLocaleString('de-DE')} {kRow.unit}
                          </td>
                          {comparisonResult.versions.map((v) => {
                            const valObj = kRow.valuesByVersionId[v.id];
                            const delta = kRow.deltasAgainstRef[v.id];
                            const isFav = kRow.isFavorableAgainstRef[v.id];
                            const isRef = v.id === effectiveRefId;

                            return (
                              <td
                                key={v.id}
                                style={{
                                  textAlign: 'right',
                                  padding: 'var(--space-3)',
                                  whiteSpace: 'nowrap',
                                  background: isRef ? 'rgba(0, 229, 255, 0.03)' : 'transparent',
                                }}
                              >
                                {valObj ? (
                                  <div>
                                    <div style={{ fontWeight: 'bold' }}>
                                      {valObj.median.toLocaleString('de-DE')} {kRow.unit}
                                    </div>
                                    <div style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>
                                      P10: {valObj.p10.toLocaleString('de-DE')} | P90: {valObj.p90.toLocaleString('de-DE')}
                                    </div>
                                    {!isRef && delta !== undefined && delta !== 0 && (
                                      <div
                                        style={{
                                          fontSize: '11px',
                                          color: isFav ? '#22c55e' : '#ef4444',
                                          fontWeight: 'bold',
                                          marginTop: '2px',
                                        }}
                                      >
                                        {delta > 0 ? '+' : ''}
                                        {delta.toLocaleString('de-DE')} {kRow.unit}
                                      </div>
                                    )}
                                  </div>
                                ) : (
                                  <span style={{ color: 'var(--color-text-secondary)' }}>Ausstehend</span>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>

            {/* 6. Root-Cause Key Differences & Rationale (Decisions 869–871) */}
            {comparisonResult.keyDifferences.length > 0 && (
              <div>
                <h4 style={{ margin: '0 0 var(--space-3) 0', fontSize: 'var(--font-size-base)', fontWeight: 'bold' }}>
                  Automatisch identifizierte Schlüsselursachen & Wirkungszusammenhänge (Entscheidungen 869–871)
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  {comparisonResult.keyDifferences.map((diff) => (
                    <Card key={diff.id} padding="var(--space-3)">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                            <Badge variant={diff.divergenceLevel === 'HIGH' ? 'orange' : 'cyan'}>
                              {diff.parameterLabel}
                            </Badge>
                            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                              ➔ Betrifft: {diff.affectedKpiLabel} ({diff.dimension})
                            </span>
                            <Badge variant={diff.causeClarity === 'CLEAR' ? 'mint' : 'neutral'}>
                              {diff.causeClarity === 'CLEAR' ? 'Ursache: Eindeutig' : 'Ursache: Nicht eindeutig bestimmbar'}
                            </Badge>
                          </div>
                          <p style={{ margin: '6px 0 0 0', fontSize: 'var(--font-size-xs)', color: 'var(--color-text)' }}>
                            {diff.explanation}
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : null}
      </div>
    </Modal>
  );
};
