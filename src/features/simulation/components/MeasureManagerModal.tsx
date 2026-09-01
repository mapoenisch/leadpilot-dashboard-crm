import React, { useState } from 'react';
import { useSimulation } from '../../../context/SimulationContext';
import { Modal } from '../../../components/ui/Modal';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Alert } from '../../../components/ui/Alert';
import { Card } from '../../../components/ui/Card';
import { Table, Column } from '../../../components/ui/Table';
import {
  MEASURE_PARAMETER_KEYS,
  Measure,
  MeasureChange,
  MeasureChangeMode,
  MeasureConflict,
  MeasureKpiDelta,
  MeasureParameterKey,
} from '../../../types/measure';
import { V1_PARAMETER_DEFINITIONS } from '../../../simulation/parameterRegistry';
import { systemContext } from '../../../simulation/systemContext';

interface MeasureManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MeasureManagerModal: React.FC<MeasureManagerModalProps> = ({ isOpen, onClose }) => {
  const {
    activeVersion,
    draftMeasures,
    addDraftMeasure,
    removeDraftMeasure,
    previewMeasures,
  } = useSimulation();

  // New measure form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [startTick, setStartTick] = useState<number>(0);
  const [durationTicks, setDurationTicks] = useState<string>(''); // empty = permanent
  const [rampUpTicks, setRampUpTicks] = useState<number>(0);
  const [changes, setChanges] = useState<MeasureChange[]>([
    { parameter: 'salesRepCount', mode: 'set', value: 4 },
  ]);
  const [formError, setFormError] = useState<string | null>(null);

  // Preview state
  const [isPreviewing, setIsPreviewing] = useState(false);
  const [previewDeltas, setPreviewDeltas] = useState<MeasureKpiDelta[] | null>(null);
  const [previewConflicts, setPreviewConflicts] = useState<MeasureConflict[]>([]);
  const [previewError, setPreviewError] = useState<string | null>(null);

  const handleAddChange = () => {
    setChanges((prev) => [...prev, { parameter: 'marketingBudgetYearly', mode: 'delta', value: 10000 }]);
  };

  const handleRemoveChange = (idx: number) => {
    setChanges((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleUpdateChange = (idx: number, patch: Partial<MeasureChange>) => {
    setChanges((prev) =>
      prev.map((c, i) => (i === idx ? { ...c, ...patch } : c))
    );
  };

  const handleSaveMeasure = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!name.trim()) {
      setFormError('Bitte geben Sie einen Namen für die Maßnahme ein.');
      return;
    }
    if (changes.length === 0) {
      setFormError('Mindestens eine Parameter-Änderung ist erforderlich.');
      return;
    }
    if (startTick < 0) {
      setFormError('Start-Tick darf nicht negativ sein.');
      return;
    }

    const duration = durationTicks.trim() !== '' ? parseInt(durationTicks, 10) : undefined;
    if (duration !== undefined && (isNaN(duration) || duration <= 0)) {
      setFormError('Dauer muss eine positive Zahl sein.');
      return;
    }

    const newMeasure: Measure = {
      id: `measure-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name: name.trim(),
      description: description.trim() || undefined,
      startTick,
      durationTicks: duration,
      rampUpTicks: rampUpTicks > 0 ? rampUpTicks : undefined,
      changes,
      createdAt: systemContext.now(),
    };

    addDraftMeasure(newMeasure);
    // Reset form
    setName('');
    setDescription('');
    setStartTick(0);
    setDurationTicks('');
    setRampUpTicks(0);
    setChanges([{ parameter: 'salesRepCount', mode: 'set', value: 4 }]);
  };

  const handleSimulatePreview = async () => {
    setIsPreviewing(true);
    setPreviewError(null);
    try {
      const result = await previewMeasures();
      setPreviewDeltas(result.kpiDeltas);
      setPreviewConflicts(result.conflicts);
    } catch (err: any) {
      setPreviewError(err.message || 'Fehler bei der Wirkungsvorschau.');
    } finally {
      setIsPreviewing(false);
    }
  };

  const previewColumns: Column<MeasureKpiDelta>[] = [
    { key: 'label', label: 'KPI', render: (row) => <strong>{row.label}</strong> },
    {
      key: 'baseValue',
      label: 'Basiswert (ohne Maßnahmen)',
      render: (row) => `${row.baseValue.toLocaleString('de-DE')} ${row.unit}`,
    },
    {
      key: 'withMeasuresValue',
      label: 'Mit Maßnahmen',
      render: (row) => `${row.withMeasuresValue.toLocaleString('de-DE')} ${row.unit}`,
    },
    {
      key: 'delta',
      label: 'Delta (absolut)',
      render: (row) => (
        <span style={{ fontWeight: 600, color: row.delta >= 0 ? 'var(--color-success)' : 'var(--color-danger)' }}>
          {row.delta >= 0 ? `+${row.delta.toLocaleString('de-DE')}` : row.delta.toLocaleString('de-DE')} {row.unit}
        </span>
      ),
    },
    {
      key: 'deltaPercent',
      label: 'Delta (%)',
      render: (row) => (
        <Badge variant={row.deltaPercent >= 0 ? 'mint' : 'red'}>
          {row.deltaPercent >= 0 ? `+${row.deltaPercent} %` : `${row.deltaPercent} %`}
        </Badge>
      ),
    },
  ];

  return (
    <Modal open={isOpen} onClose={onClose} title="Maßnahmen & Wirkungsvorschau" maxWidth="880px">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', width: '100%' }}>
        
        {/* Info Banner */}
        <div style={{ background: 'var(--color-bg-secondary)', padding: 'var(--space-4)', borderRadius: 'var(--radius-md)' }}>
          <div style={{ fontWeight: 600, fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-1)' }}>
            Aktive Szenarioversion: {activeVersion ? `v${activeVersion.versionNumber}` : 'Keine ausgewählt'}
          </div>
          <p style={{ margin: 0, fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
            Definieren Sie zeitlich gestaffelte Maßnahmen mit Ramp-up und befristeter Wirkung. Führen Sie eine
            side-effect-freie <strong>Wirkungsvorschau</strong> durch, bevor Sie den echten Lauf starten.
          </p>
        </div>

        {/* Existing Measures List */}
        <div>
          <h4 style={{ margin: '0 0 var(--space-3) 0', fontSize: 'var(--font-size-base)', fontWeight: 600 }}>
            Aktive Maßnahmen ({draftMeasures.length})
          </h4>
          {draftMeasures.length === 0 ? (
            <Card padding="var(--space-4)">
              <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
                Noch keine Maßnahmen für diesen Lauf angelegt. Verwenden Sie das Formular unten, um eine Maßnahme hinzuzufügen.
              </div>
            </Card>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {draftMeasures.map((m) => {
                const endTick = m.durationTicks !== undefined ? m.startTick + m.durationTicks : undefined;
                return (
                  <Card key={m.id} padding="var(--space-4)">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                          <span style={{ fontWeight: 600, fontSize: 'var(--font-size-sm)' }}>{m.name}</span>
                          <Badge variant="cyan">Start: Tick #{m.startTick}</Badge>
                          {m.rampUpTicks ? <Badge variant="orange">Ramp-up: {m.rampUpTicks} Ticks</Badge> : null}
                          {m.durationTicks ? (
                            <Badge variant="neutral">Dauer: {m.durationTicks} Ticks (bis Tick #{endTick})</Badge>
                          ) : (
                            <Badge variant="mint">Dauerhaft</Badge>
                          )}
                        </div>
                        {m.description && (
                          <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-1)' }}>
                            {m.description}
                          </div>
                        )}
                        <div style={{ marginTop: 'var(--space-2)', display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                          {m.changes.map((c, idx) => {
                            const def = V1_PARAMETER_DEFINITIONS[c.parameter];
                            const modeLabel = c.mode === 'set' ? '=' : c.mode === 'delta' ? (c.value >= 0 ? '+' : '') : '×';
                            const valFormatted = c.mode === 'multiply' ? `${c.value}x` : `${c.value} ${def?.unit || ''}`;
                            return (
                              <span
                                key={idx}
                                style={{
                                  background: 'var(--color-bg-secondary)',
                                  padding: '2px 8px',
                                  borderRadius: 'var(--radius-sm)',
                                  fontSize: 'var(--font-size-xs)',
                                }}
                              >
                                <strong>{def?.label || c.parameter}:</strong> {modeLabel} {valFormatted}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                      <Button variant="danger" size="sm" onClick={() => removeDraftMeasure(m.id)}>
                        Löschen
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>

        {/* Action Button: Simulate Preview */}
        {draftMeasures.length > 0 && (
          <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center', flexWrap: 'wrap' }}>
            <Button variant="primary" onClick={handleSimulatePreview} disabled={isPreviewing} style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
              {isPreviewing ? 'Simuliere Wirkungsvorschau...' : '⚡ Wirkungsvorschau simulieren'}
            </Button>
            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
              (Führt 2 identische Seed-Läufe aus, vergleicht KPI-Deltas, speichert keine Daten)
            </span>
          </div>
        )}

        {/* Preview Results */}
        {previewError && (
          <Alert variant="error" title="Fehler bei Wirkungsvorschau">
            {previewError}
          </Alert>
        )}

        {previewConflicts.length > 0 && (
          <Alert variant="warning" title="Konfliktwarnungen erkannt">
            <ul style={{ margin: 0, paddingLeft: 'var(--space-4)' }}>
              {previewConflicts.map((conf, idx) => (
                <li key={idx} style={{ fontSize: 'var(--font-size-xs)' }}>
                  {conf.message}
                </li>
              ))}
            </ul>
          </Alert>
        )}

        {previewDeltas && (
          <div>
            <h4 style={{ margin: '0 0 var(--space-3) 0', fontSize: 'var(--font-size-base)', fontWeight: 600 }}>
              Ergebnis der Wirkungsvorschau (50 Ticks)
            </h4>
            <div style={{ width: '100%', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
              <Table columns={previewColumns} rows={previewDeltas} minWidth="600px" />
            </div>
          </div>
        )}

        <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: 'var(--space-2) 0' }} />

        {/* New Measure Form */}
        <div>
          <h4 style={{ margin: '0 0 var(--space-3) 0', fontSize: 'var(--font-size-base)', fontWeight: 600 }}>
            Neue Maßnahme hinzufügen
          </h4>

          {formError && (
            <div style={{ marginBottom: 'var(--space-3)' }}>
              <Alert variant="error">
                {formError}
              </Alert>
            </div>
          )}

          <form onSubmit={handleSaveMeasure} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-3)' }}>
              <div>
                <label style={{ display: 'block', fontSize: 'var(--font-size-xs)', fontWeight: 600, marginBottom: 4 }}>
                  Name der Maßnahme *
                </label>
                <input
                  type="text"
                  placeholder="z. B. Sales-Team Verdopplung"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    boxSizing: 'border-box',
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 'var(--font-size-xs)', fontWeight: 600, marginBottom: 4 }}>
                  Beschreibung (optional)
                </label>
                <input
                  type="text"
                  placeholder="z. B. Zusätzliche Vertriebsoffensive in Q2"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    boxSizing: 'border-box',
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 'var(--space-3)' }}>
              <div>
                <label style={{ display: 'block', fontSize: 'var(--font-size-xs)', fontWeight: 600, marginBottom: 4 }}>
                  Start (Tick #)
                </label>
                <input
                  type="number"
                  min={0}
                  value={startTick}
                  onChange={(e) => setStartTick(parseInt(e.target.value, 10) || 0)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    boxSizing: 'border-box',
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 'var(--font-size-xs)', fontWeight: 600, marginBottom: 4 }}>
                  Ramp-up (Ticks)
                </label>
                <input
                  type="number"
                  min={0}
                  placeholder="0 = sofort"
                  value={rampUpTicks}
                  onChange={(e) => setRampUpTicks(parseInt(e.target.value, 10) || 0)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 'var(--font-size-xs)', fontWeight: 600, marginBottom: 4 }}>
                  Dauer (Ticks, leer = dauerhaft)
                </label>
                <input
                  type="number"
                  min={1}
                  placeholder="dauerhaft"
                  value={durationTicks}
                  onChange={(e) => setDurationTicks(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    boxSizing: 'border-box',
                  }}
                />
              </div>
            </div>

            {/* Changes Section */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
                <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600 }}>Parameter-Änderungen</span>
                <Button type="button" variant="secondary" size="sm" onClick={handleAddChange} style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
                  + Parameter hinzufügen
                </Button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                {changes.map((c, idx) => {
                  const def = V1_PARAMETER_DEFINITIONS[c.parameter];
                  return (
                    <div
                      key={idx}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr)) auto',
                        gap: 'var(--space-2)',
                        alignItems: 'center',
                      }}
                    >
                      <select
                        value={c.parameter}
                        onChange={(e) =>
                          handleUpdateChange(idx, { parameter: e.target.value as MeasureParameterKey })
                        }
                        style={{
                          padding: '8px 12px',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--color-border)',
                          boxSizing: 'border-box',
                          width: '100%',
                        }}
                      >
                        {MEASURE_PARAMETER_KEYS.map((k) => (
                          <option key={k} value={k}>
                            {V1_PARAMETER_DEFINITIONS[k]?.label || k}
                          </option>
                        ))}
                      </select>

                      <select
                        value={c.mode}
                        onChange={(e) =>
                          handleUpdateChange(idx, { mode: e.target.value as MeasureChangeMode })
                        }
                        style={{
                          padding: '8px 12px',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--color-border)',
                          boxSizing: 'border-box',
                          width: '100%',
                        }}
                      >
                        <option value="set">Set (Zielwert)</option>
                        <option value="delta">Delta (+/-)</option>
                        <option value="multiply">Multiply (Faktor)</option>
                      </select>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <input
                          type="number"
                          step={c.mode === 'multiply' ? '0.1' : def?.step || '1'}
                          value={c.value}
                          onChange={(e) =>
                            handleUpdateChange(idx, { value: parseFloat(e.target.value) || 0 })
                          }
                          style={{
                            width: '100%',
                            padding: '8px 12px',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid var(--color-border)',
                            boxSizing: 'border-box',
                          }}
                        />
                        <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap', flexShrink: 0 }}>
                          {c.mode === 'multiply' ? 'x' : def?.unit}
                        </span>
                      </div>

                      {changes.length > 1 && (
                        <Button
                          type="button"
                          variant="danger"
                          size="sm"
                          onClick={() => handleRemoveChange(idx)}
                          style={{ padding: '8px 12px', flexShrink: 0 }}
                        >
                          ✕
                        </Button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--space-2)' }}>
              <Button type="submit" variant="primary" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
                Maßnahme speichern
              </Button>
            </div>
          </form>
        </div>
      </div>
    </Modal>
  );
};
