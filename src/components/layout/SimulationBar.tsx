import React from 'react';
import { simulationService } from '../../simulation/simulationService';
import { SimulationEvent, SimulationSpeed, SimulationState } from '../../types/simulation';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { Badge } from '../ui/Badge';

export function SimulationBar() {
  const [simState, setSimState] = React.useState<SimulationState>(simulationService.getState());
  const [lastEvent, setLastEvent] = React.useState<SimulationEvent | null>(null);

  React.useEffect(() => {
    const unsubscribe = simulationService.subscribe((event, newState) => {
      setSimState(newState);
      setLastEvent(event);
    });
    return unsubscribe;
  }, []);

  const toggleRun = () => {
    if (simState.isRunning) {
      simulationService.pause();
    } else {
      simulationService.start();
    }
  };

  const handleSpeed = (speed: SimulationSpeed) => {
    simulationService.setSpeed(speed);
  };

  const metrics = simState.metrics ?? {
    liveLeads: simState.totalLeadsGenerated ?? 0,
    liveWonDeals: simState.totalDealsWon ?? 0,
    liveARR: simState.currentARR ?? 411840,
  };

  return (
    <div
      style={{
        background: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-border)',
        padding: '8px var(--space-5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 'var(--space-4)',
        fontSize: '13px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span
            className={simState.isRunning ? 'pulse-live' : ''}
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: simState.isRunning ? 'var(--color-primary)' : '#e5c07b',
              display: 'inline-block',
            }}
          />
          <span style={{ fontWeight: 600, color: simState.isRunning ? 'var(--color-primary)' : 'var(--color-text-muted)' }}>
            {simState.isRunning ? 'SIMULATION AKTIV (Ebene B)' : 'SIMULATION PAUSIERT'}
          </span>
        </div>

        <Button
          size="sm"
          variant={simState.isRunning ? 'secondary' : 'primary'}
          onClick={toggleRun}
          iconLeft={<Icon name={simState.isRunning ? 'pause' : 'play'} size={14} />}
        >
          {simState.isRunning ? 'Pausieren' : 'Starten'}
        </Button>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            background: 'var(--color-bg-deep)',
            borderRadius: 'var(--radius-full)',
            padding: '2px 6px',
            border: '1px solid var(--color-border-soft)',
          }}
        >
          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginLeft: '4px', marginRight: '4px' }}>Tempo:</span>
          {([1, 2, 5, 10] as SimulationSpeed[]).map((s) => (
            <button
              key={s}
              onClick={() => handleSpeed(s)}
              style={{
                background: simState.speed === s ? 'var(--color-primary-soft)' : 'transparent',
                color: simState.speed === s ? 'var(--color-primary)' : 'var(--color-text-muted)',
                border: 'none',
                borderRadius: 'var(--radius-full)',
                padding: '2px 8px',
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      <div
        style={{
          flex: 1,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          color: 'var(--color-text-muted)',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-3)',
          justifyContent: 'center',
        }}
      >
        <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-primary)', background: 'var(--color-primary-soft)', padding: '2px 6px', borderRadius: '4px' }}>
          Tick #{simState.tickCount}
        </span>
        {lastEvent ? (
          <>
            <Badge variant={lastEvent.type === 'DEAL_WON' ? 'cyan' : lastEvent.type === 'NEW_LEAD' ? 'orange' : 'neutral'}>
              {lastEvent.timestamp}
            </Badge>
            <span style={{ color: 'var(--color-text)', fontWeight: 500 }}>{lastEvent.title}:</span>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{lastEvent.details}</span>
          </>
        ) : (
          <span>Klicken Sie auf <strong>Starten</strong>, um die regelbasierte Unternehmenssimulation (Ebene B) auszuführen.</span>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', fontSize: '12px', color: 'var(--color-text-muted)' }}>
        <div>Live Leads: <strong style={{ color: 'var(--color-text)' }}>{metrics.liveLeads}</strong></div>
        <div>Live Deals Won: <strong style={{ color: 'var(--color-primary)' }}>{metrics.liveWonDeals}</strong></div>
        <div>Live ARR: <strong style={{ color: 'var(--color-accent)' }}>{metrics.liveARR.toLocaleString('de-DE')} €</strong></div>
      </div>
    </div>
  );
}
