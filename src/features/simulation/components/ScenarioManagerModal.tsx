import React, { useState } from 'react';
import { useSimulation } from '../../../context/SimulationContext';
import { Modal } from '../../../components/ui/Modal';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Alert } from '../../../components/ui/Alert';
import { parameterRegistry } from '../../../simulation/parameterRegistry';
import { ScenarioParameters } from '../../../types/scenario';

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
  } = useSimulation();

  const [isCreatingVersion, setIsCreatingVersion] = useState(false);
  const [descriptionInput, setDescriptionInput] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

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

  const handleChannelMixChange = (ch: string, val: number) => {
    setFormParams((prev) => ({
      ...prev,
      channelMix: {
        ...(prev.channelMix || { linkedIn: 38, seo: 22, partner: 18, webinar: 12, outbound: 10 }),
        [ch]: val,
      },
    }));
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
      createNewVersion(activeScenario.id, formParams, descriptionInput || undefined);
      setIsCreatingVersion(false);
      setDescriptionInput('');
      setValidationError(null);
    } catch (err: any) {
      setValidationError(err.message || 'Fehler beim Erstellen der Version.');
    }
  };

  return (
    <Modal open={isOpen} onClose={onClose} title="Szenario & Version-Manager">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', minWidth: '550px' }}>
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
          <div>
            <Button variant="secondary" onClick={() => setIsCreatingVersion(true)}>
              + Neue ScenarioVersion (v{versions.length + 1}) aus Parameter-Set erstellen
            </Button>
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
    </Modal>
  );
};
