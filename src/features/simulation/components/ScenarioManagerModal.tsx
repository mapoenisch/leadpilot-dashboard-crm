import React, { useState, useMemo } from 'react';
import { useSimulation } from '../../../context/SimulationContext';
import { Modal } from '../../../components/ui/Modal';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Alert } from '../../../components/ui/Alert';
import { Card } from '../../../components/ui/Card';
import { Table } from '../../../components/ui/Table';
import { parameterRegistry } from '../../../simulation/parameterRegistry';
import { DEFAULT_BASE_2026_VERSION_ID } from '../../../simulation/scenarioRepository';
import { ScenarioParameters, VersionComparisonResult } from '../../../types/scenario';

interface ScenarioManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ScenarioManagerModal: React.FC<ScenarioManagerModalProps> = ({ isOpen, onClose }) => {
  const {
    scenarios,
    activeScenario,
    activeVersion,
    versions,
    selectScenario,
    selectVersion,
    createNewVersion,
    scenarioService,
  } = useSimulation();

  const [activeTab, setActiveTab] = useState<'manage' | 'diff'>('manage');
  const [isCreatingVersion, setIsCreatingVersion] = useState(false);
  const [descriptionInput, setDescriptionInput] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  // Version selection for Side-by-Side Diff
  const [diffVersionIdA, setDiffVersionIdA] = useState<string>(
    versions[0]?.id || activeVersion?.id || ''
  );
  const [diffVersionIdB, setDiffVersionIdB] = useState<string>(
    versions[1]?.id || versions[0]?.id || activeVersion?.id || ''
  );
  const [showOnlyChangedParams, setShowOnlyChangedParams] = useState(false);

  // Keep diff version IDs valid when versions change
  React.useEffect(() => {
    if (versions.length > 0) {
      if (!versions.some((v) => v.id === diffVersionIdA)) {
        setDiffVersionIdA(versions[0].id);
      }
      if (!versions.some((v) => v.id === diffVersionIdB)) {
        setDiffVersionIdB(versions[versions.length > 1 ? 1 : 0].id);
      }
    }
  }, [versions, diffVersionIdA, diffVersionIdB]);

  // Form parameters state initialized with current active version or defaults
  const [formParams, setFormParams] = useState<Partial<ScenarioParameters>>({
    marketingBudgetYearly: activeVersion?.parameters.marketingBudgetYearly ?? 65000,
    trialToPaidConversion: activeVersion?.parameters.trialToPaidConversion ?? 18,
    churnRateMonthly: activeVersion?.parameters.churnRateMonthly ?? 2.8,
    salesRepCount: activeVersion?.parameters.salesRepCount ?? 2,
    csRepCount: activeVersion?.parameters.csRepCount ?? 2,
    salesCycleDays: activeVersion?.parameters.salesCycleDays ?? 38,
    channelMix: activeVersion?.parameters.channelMix ?? {
      linkedIn: 38,
      seo: 22,
      partner: 18,
      webinar: 12,
      outbound: 10,
    },
  });

  const handleParamChange = (field: keyof ScenarioParameters, val: any) => {
    setFormParams((prev) => ({ ...prev, [field]: val }));
    setValidationError(null);
  };

  const handleCreateVersion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeScenario) return;

    // Run Preflight / Parameter Registry validation
    const validation = parameterRegistry.validateAllParameters({
      ...activeVersion?.parameters,
      ...formParams,
    } as ScenarioParameters);

    if (!validation.valid) {
      setValidationError(`Preflight-Validierung fehlgeschlagen: ${validation.errors.join('; ')}`);
      return;
    }

    try {
      const newVer = createNewVersion(activeScenario.id, formParams, descriptionInput || undefined);
      setIsCreatingVersion(false);
      setDescriptionInput('');
      setValidationError(null);
      // Auto-set version B to the newly created version and switch to diff
      setDiffVersionIdB(newVer.id);
    } catch (err: any) {
      setValidationError(err.message || 'Fehler beim Erstellen der Version.');
    }
  };

  // Compute deterministic comparison using domain logic in ScenarioService
  const comparisonResult: VersionComparisonResult | null = useMemo(() => {
    if (!diffVersionIdA || !diffVersionIdB) return null;
    try {
      return scenarioService.compareVersions(diffVersionIdA, diffVersionIdB);
    } catch (err) {
      console.warn('Could not compute version comparison:', err);
      return null;
    }
  }, [scenarioService, diffVersionIdA, diffVersionIdB]);

  const filteredParamDiffs = useMemo(() => {
    if (!comparisonResult) return [];
    if (!showOnlyChangedParams) return comparisonResult.parameterDiffs;
    return comparisonResult.parameterDiffs.filter((p) => p.hasChanged);
  }, [comparisonResult, showOnlyChangedParams]);

  const handleSwapVersions = () => {
    const temp = diffVersionIdA;
    setDiffVersionIdA(diffVersionIdB);
    setDiffVersionIdB(temp);
  };

  const paramDiffColumns = [
    {
      key: 'label',
      label: 'Parameter',
      render: (r: any) => (
        <div>
          <strong style={{ color: r.hasChanged ? 'var(--color-primary)' : 'var(--color-text)' }}>
            {r.label}
          </strong>
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginLeft: '6px' }}>
            ({r.unit || 'Wert'})
          </span>
        </div>
      ),
    },
    {
      key: 'formattedValueA',
      label: `Version A (v${comparisonResult?.versionA.versionNumber ?? 'A'})`,
      render: (r: any) => (
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--color-text)' }}>
          {r.formattedValueA}
        </span>
      ),
    },
    {
      key: 'formattedValueB',
      label: `Version B (v${comparisonResult?.versionB.versionNumber ?? 'B'})`,
      render: (r: any) => (
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            color: r.hasChanged ? 'var(--color-primary)' : 'var(--color-text)',
            fontWeight: r.hasChanged ? 700 : 400,
          }}
        >
          {r.formattedValueB}
        </span>
      ),
    },
    {
      key: 'delta',
      label: 'Änderung / Delta (Δ)',
      render: (r: any) => {
        if (!r.hasChanged) {
          return <Badge variant="neutral">Unverändert</Badge>;
        }
        if (typeof r.delta === 'number') {
          const isPositive = r.delta > 0;
          return (
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <Badge variant={isPositive ? 'cyan' : 'orange'}>
                {isPositive ? '+' : ''}
                {r.delta.toLocaleString('de-DE')} {r.unit}
              </Badge>
              {typeof r.deltaPercent === 'number' && (
                <span style={{ fontSize: '11.5px', color: 'var(--color-text-muted)' }}>
                  ({isPositive ? '+' : ''}
                  {r.deltaPercent}%)
                </span>
              )}
            </div>
          );
        }
        return <Badge variant="orange">Geändert</Badge>;
      },
    },
  ];

  const kpiDiffColumns = [
    {
      key: 'label',
      label: 'KPI (Kennzahl)',
      render: (r: any) => (
        <div>
          <strong style={{ color: 'var(--color-text)' }}>{r.label}</strong>
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginLeft: '6px' }}>
            ({r.unit})
          </span>
        </div>
      ),
    },
    {
      key: 'baselineValue',
      label: 'Baseline 2026',
      render: (r: any) => (
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12.5px', color: 'var(--color-text-muted)' }}>
          {r.baselineValue.toLocaleString('de-DE')} {r.unit}
        </span>
      ),
    },
    {
      key: 'valueA',
      label: `Version A (v${comparisonResult?.versionA.versionNumber ?? 'A'})`,
      render: (r: any) => {
        if (!r.hasResultA) {
          return <Badge variant="neutral">Simulation ausstehend</Badge>;
        }
        const status = r.goalEvaluationA?.status;
        const badgeVariant =
          status === 'ACHIEVED' ? 'cyan' : status === 'AT_RISK' ? 'orange' : 'neutral';
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--color-text)' }}>
              {r.valueA.toLocaleString('de-DE')} {r.unit}
            </span>
            {status && status !== 'NO_TARGET' && (
              <span style={{ fontSize: '11px' }}>
                <Badge variant={badgeVariant}>{status}</Badge>
              </span>
            )}
          </div>
        );
      },
    },
    {
      key: 'valueB',
      label: `Version B (v${comparisonResult?.versionB.versionNumber ?? 'B'})`,
      render: (r: any) => {
        if (!r.hasResultB) {
          return <Badge variant="neutral">Simulation ausstehend</Badge>;
        }
        const status = r.goalEvaluationB?.status;
        const badgeVariant =
          status === 'ACHIEVED' ? 'cyan' : status === 'AT_RISK' ? 'orange' : 'neutral';
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--color-primary)' }}>
              {r.valueB.toLocaleString('de-DE')} {r.unit}
            </span>
            {status && status !== 'NO_TARGET' && (
              <span style={{ fontSize: '11px' }}>
                <Badge variant={badgeVariant}>{status}</Badge>
              </span>
            )}
          </div>
        );
      },
    },
    {
      key: 'comparisonAB',
      label: 'Delta vA ➔ vB',
      render: (r: any) => {
        if (!r.hasResultA || !r.hasResultB || !r.comparisonAB) {
          return <span style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>– (Simulation ausstehend)</span>;
        }
        const delta = r.comparisonAB.absoluteDelta;
        const percent = r.comparisonAB.percentChange;
        const isPos = r.comparisonAB.isPositiveChange;
        const sign = delta > 0 ? '+' : '';

        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Badge variant={isPos ? 'cyan' : 'orange'}>
              {sign}
              {delta.toLocaleString('de-DE')} {r.unit}
            </Badge>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '11.5px',
                color: isPos ? 'var(--color-success)' : 'var(--color-accent)',
                fontWeight: 600,
              }}
            >
              ({sign}
              {percent}%)
            </span>
          </div>
        );
      },
    },
  ];

  return (
    <Modal open={isOpen} onClose={onClose} title="Szenario- & Versions-Manager" maxWidth="960px">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', width: '100%' }}>
        
        {/* Navigation Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--color-border)', gap: '8px', paddingBottom: '8px' }}>
          <button
            onClick={() => setActiveTab('manage')}
            style={{
              background: activeTab === 'manage' ? 'var(--color-primary-soft)' : 'transparent',
              color: activeTab === 'manage' ? 'var(--color-primary)' : 'var(--color-text-muted)',
              border: activeTab === 'manage' ? '1px solid var(--color-primary)' : '1px solid transparent',
              borderRadius: 'var(--radius-md)',
              padding: '6px 14px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            ⚙️ Szenario & Versionen verwalten
          </button>
          <button
            onClick={() => setActiveTab('diff')}
            style={{
              background: activeTab === 'diff' ? 'var(--color-primary-soft)' : 'transparent',
              color: activeTab === 'diff' ? 'var(--color-primary)' : 'var(--color-text-muted)',
              border: activeTab === 'diff' ? '1px solid var(--color-primary)' : '1px solid transparent',
              borderRadius: 'var(--radius-md)',
              padding: '6px 14px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            ⚖️ Szenario-Versionen-Diff (Side-by-Side)
            {versions.length > 1 && <Badge variant="cyan">{versions.length} Versionen</Badge>}
          </button>
        </div>

        {/* TAB 1: MANAGE SCENARIO & VERSIONS */}
        {activeTab === 'manage' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {/* Active Scenario Selector */}
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
                Aktives Szenario wählen:
              </label>
              <select
                value={activeScenario?.id || ''}
                onChange={(e) => selectScenario(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--color-bg-deep)',
                  color: 'var(--color-text)',
                  border: '1px solid var(--color-border)',
                  fontSize: '13.5px',
                }}
              >
                {scenarios.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} {s.isProtected ? '(Geschützt - Base 2026)' : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* Version History Selector */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-muted)' }}>Versionshistorie:</span>
                {activeScenario?.isProtected && <Badge variant="neutral">Basis-Szenario ist geschützt</Badge>}
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {versions.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => selectVersion(v.id)}
                    style={{
                      background: activeVersion?.id === v.id ? 'var(--color-primary)' : 'var(--color-bg-deep)',
                      color: activeVersion?.id === v.id ? '#000' : 'var(--color-text)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '6px 12px',
                      fontSize: '12.5px',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    v{v.versionNumber} ({v.description || 'Version'})
                  </button>
                ))}
              </div>
            </div>

            {/* Action Toggle to Create New Version */}
            {!isCreatingVersion ? (
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Button variant="secondary" onClick={() => setIsCreatingVersion(true)}>
                  + Neue ScenarioVersion (v{versions.length + 1}) aus Parameter-Set erstellen
                </Button>
                {versions.length > 1 && (
                  <Button variant="secondary" onClick={() => setActiveTab('diff')}>
                    Vergleich gegen andere Version öffnen ➔
                  </Button>
                )}
              </div>
            ) : (
              <form onSubmit={handleCreateVersion} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginTop: '8px' }}>
                <h4 style={{ margin: 0, fontSize: '14px', color: 'var(--color-primary)' }}>
                  Neue Version (v{versions.length + 1}) definieren
                </h4>

                {validationError && (
                  <Alert variant="error" title="Validierungsfehler">
                    {validationError}
                  </Alert>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '12.5px' }}>
                  <div>
                    <label style={{ display: 'block', color: 'var(--color-text-muted)', marginBottom: '2px' }}>
                      Marketing-Budget (€/Jahr, 30.000 - 150.000):
                    </label>
                    <input
                      type="number"
                      value={formParams.marketingBudgetYearly || 65000}
                      onChange={(e) => handleParamChange('marketingBudgetYearly', Number(e.target.value))}
                      style={{ width: '100%', padding: '6px', borderRadius: '4px', background: 'var(--color-bg-deep)', color: '#fff', border: '1px solid var(--color-border)' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', color: 'var(--color-text-muted)', marginBottom: '2px' }}>
                      Trial-to-Paid Conversion (% , 10 - 40):
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      value={formParams.trialToPaidConversion || 18}
                      onChange={(e) => handleParamChange('trialToPaidConversion', Number(e.target.value))}
                      style={{ width: '100%', padding: '6px', borderRadius: '4px', background: 'var(--color-bg-deep)', color: '#fff', border: '1px solid var(--color-border)' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', color: 'var(--color-text-muted)', marginBottom: '2px' }}>
                      Ziel-Churn (%/Monat, 0,5 - 5,0):
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={formParams.churnRateMonthly || 2.8}
                      onChange={(e) => handleParamChange('churnRateMonthly', Number(e.target.value))}
                      style={{ width: '100%', padding: '6px', borderRadius: '4px', background: 'var(--color-bg-deep)', color: '#fff', border: '1px solid var(--color-border)' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', color: 'var(--color-text-muted)', marginBottom: '2px' }}>
                      Sales Kapazität (FTE, 2 - 10):
                    </label>
                    <input
                      type="number"
                      value={formParams.salesRepCount || 2}
                      onChange={(e) => handleParamChange('salesRepCount', Number(e.target.value))}
                      style={{ width: '100%', padding: '6px', borderRadius: '4px', background: 'var(--color-bg-deep)', color: '#fff', border: '1px solid var(--color-border)' }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12.5px', color: 'var(--color-text-muted)', marginBottom: '2px' }}>
                    Versionsbeschreibung:
                  </label>
                  <input
                    type="text"
                    placeholder="z.B. Erhöhtes Marketing-Budget auf 100k"
                    value={descriptionInput}
                    onChange={(e) => setDescriptionInput(e.target.value)}
                    style={{ width: '100%', padding: '6px', borderRadius: '4px', background: 'var(--color-bg-deep)', color: '#fff', border: '1px solid var(--color-border)', fontSize: '12.5px' }}
                  />
                </div>

                <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '8px' }}>
                  <Button type="button" variant="secondary" onClick={() => setIsCreatingVersion(false)}>
                    Abbrechen
                  </Button>
                  <Button type="submit" variant="primary">
                    Version Speichern & Preflight Prüfen
                  </Button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* TAB 2: SIDE-BY-SIDE VERSION DIFF */}
        {activeTab === 'diff' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            
            {/* Version Selectors & Controls */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 'var(--space-3)',
                alignItems: 'center',
                background: 'var(--color-bg-deep)',
                padding: '14px 16px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
              }}
            >
              <div style={{ flex: '1 1 200px', minWidth: '180px' }}>
                <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px', whiteSpace: 'nowrap' }}>
                  Referenz-Version (Version A):
                </label>
                <select
                  value={diffVersionIdA}
                  onChange={(e) => setDiffVersionIdA(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '7px 10px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--color-surface)',
                    color: 'var(--color-text)',
                    border: '1px solid var(--color-border)',
                    fontSize: '13px',
                    boxSizing: 'border-box',
                  }}
                >
                  {versions.map((v) => (
                    <option key={v.id} value={v.id}>
                      v{v.versionNumber} ({v.description || 'Version'}) {v.id === DEFAULT_BASE_2026_VERSION_ID ? '★ Base' : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ alignSelf: 'center', flexShrink: 0, padding: '0 4px' }}>
                <Button variant="secondary" size="sm" onClick={handleSwapVersions} title="Versionen tauschen" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
                  ⇄ Tauschen
                </Button>
              </div>

              <div style={{ flex: '1 1 200px', minWidth: '180px' }}>
                <label style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-primary)', display: 'block', marginBottom: '4px', whiteSpace: 'nowrap' }}>
                  Vergleichs-Version (Version B):
                </label>
                <select
                  value={diffVersionIdB}
                  onChange={(e) => setDiffVersionIdB(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '7px 10px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--color-surface)',
                    color: 'var(--color-primary)',
                    border: '1px solid var(--color-primary)',
                    fontSize: '13px',
                    fontWeight: 600,
                    boxSizing: 'border-box',
                  }}
                >
                  {versions.map((v) => (
                    <option key={v.id} value={v.id}>
                      v{v.versionNumber} ({v.description || 'Version'}) {v.id === activeVersion?.id ? '● Aktiv' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Summary Explanation Banner */}
            {comparisonResult && (
              <Card featured>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span style={{ fontSize: '15px' }}>💡</span>
                  <strong style={{ color: 'var(--color-primary)', fontSize: '13.5px' }}>
                    Strukturierte Management-Erklärung (Decision 1273 & 1637):
                  </strong>
                </div>
                <div style={{ fontSize: '13px', color: 'var(--color-text)', lineHeight: 1.5 }}>
                  {comparisonResult.summaryExplanation}
                </div>
              </Card>
            )}

            {/* SECTION 1: KPI-Diff & Zielstatus */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                <h4 style={{ margin: 0, fontSize: '14px', color: 'var(--color-text)' }}>
                  📊 KPI-Auswirkung & Zielerreichung (vA vs. vB)
                </h4>
                <Badge variant="neutral">Directionality-bewertet</Badge>
              </div>
              <Card padding="0">
                <div style={{ width: '100%', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
                  <Table columns={kpiDiffColumns} rows={comparisonResult?.kpiComparisons || []} minWidth="650px" />
                </div>
              </Card>
            </div>

            {/* SECTION 2: Parameter-Diff */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                <h4 style={{ margin: 0, fontSize: '14px', color: 'var(--color-text)' }}>
                  ⚙️ Parameter-Gegenüberstellung (Side-by-Side)
                </h4>
                <label style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                  <input
                    type="checkbox"
                    checked={showOnlyChangedParams}
                    onChange={(e) => setShowOnlyChangedParams(e.target.checked)}
                  />
                  Nur geänderte Parameter ({comparisonResult?.parameterDiffs.filter((p) => p.hasChanged).length || 0}) anzeigen
                </label>
              </div>
              <Card padding="0">
                <div style={{ width: '100%', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
                  <Table columns={paramDiffColumns} rows={filteredParamDiffs} minWidth="650px" />
                </div>
              </Card>
            </div>

            {/* Explanations Section */}
            {comparisonResult && (
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '4px', padding: '8px 12px', background: 'var(--color-bg-deep)', borderRadius: 'var(--radius-sm)' }}>
                <strong>Zielstatus & Simulationsstatus:</strong>
                {comparisonResult.kpiComparisons.map((k) => (
                  <div key={k.kpiId}>
                    • <strong>{k.label}:</strong> {k.goalEvaluationB?.explanation || (k.hasResultB ? 'Zielwert geprüft.' : `Kein Simulationslauf für Version ${comparisonResult.versionB.versionNumber} vorhanden (Simulation erforderlich).`)}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </Modal>
  );
};
