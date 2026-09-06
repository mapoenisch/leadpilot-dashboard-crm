import { useState, useEffect, useCallback, useRef } from 'react';
import {
  fetchLatestLiveKpi,
  subscribeToLiveKpi,
  isLiveKpiReadConfigured,
  LiveKpiSnapshot,
  LiveKpiReadStatus,
} from '@/services/liveKpi/liveKpiReadAdapter';

export interface UseLiveKpiResult {
  snapshot: LiveKpiSnapshot | null;
  status: LiveKpiReadStatus;
  error: Error | null;
  refresh: () => Promise<void>;
}

/**
 * React Hook zur sicheren, isolierten Anbindung einer Live-KPI (Ebene C).
 *
 * Verwaltet Snapshot, Realtime-Subscription, explizite Channel-Statusübergänge
 * und garantiert deterministischen Cleanup ohne Memory- oder Connection-Leaks.
 * Schützt durch lokale Generation-IDs gegen Stale-Response-Races bei schnellem KPI-Wechsel.
 */
export function useLiveKpi(kpiId: string): UseLiveKpiResult {
  const [snapshot, setSnapshot] = useState<LiveKpiSnapshot | null>(null);
  const [status, setStatus] = useState<LiveKpiReadStatus>(() =>
    isLiveKpiReadConfigured() ? 'loading' : 'unconfigured'
  );
  const [error, setError] = useState<Error | null>(null);

  // Generation-Zähler verhindert Stale-Response-Races bei schnellem kpiId-Wechsel
  const generationRef = useRef(0);

  const refresh = useCallback(async () => {
    if (!isLiveKpiReadConfigured()) {
      setStatus('unconfigured');
      setSnapshot(null);
      setError(null);
      return;
    }

    const currentGen = generationRef.current;
    try {
      const data = await fetchLatestLiveKpi(kpiId);
      if (generationRef.current === currentGen) {
        setSnapshot(data);
        setError(null);
      }
    } catch (err) {
      if (generationRef.current === currentGen) {
        setError(err instanceof Error ? err : new Error(String(err)));
        setStatus('error');
      }
    }
  }, [kpiId]);

  useEffect(() => {
    const currentGen = ++generationRef.current;
    let isCancelled = false;

    if (!isLiveKpiReadConfigured()) {
      setStatus('unconfigured');
      setSnapshot(null);
      setError(null);
      return () => {
        isCancelled = true;
      };
    }

    setStatus('loading');
    setError(null);

    // 1. Initialen Snapshot laden
    fetchLatestLiveKpi(kpiId)
      .then((data) => {
        if (isCancelled || generationRef.current !== currentGen) return;
        setSnapshot(data);
        setError(null);
      })
      .catch((err) => {
        if (isCancelled || generationRef.current !== currentGen) return;
        setError(err instanceof Error ? err : new Error(String(err)));
        setStatus('error');
      });

    // 2. Realtime-Subscription mit strikter Statusbehandlung
    const subscription = subscribeToLiveKpi(
      kpiId,
      (newSnapshot) => {
        if (isCancelled || generationRef.current !== currentGen) return;
        setSnapshot(newSnapshot);
        setStatus('live');
        setError(null);
      },
      (channelStatus) => {
        if (isCancelled || generationRef.current !== currentGen) return;

        if (channelStatus === 'subscribed') {
          // Nach SUBSCRIBED darf der Status nur auf live wechseln, wenn der erneute Snapshot-Read erfolgreich war
          fetchLatestLiveKpi(kpiId)
            .then((data) => {
              if (isCancelled || generationRef.current !== currentGen) return;
              setSnapshot(data);
              setError(null);
              setStatus('live');
            })
            .catch((err) => {
              if (isCancelled || generationRef.current !== currentGen) return;
              setError(err instanceof Error ? err : new Error(String(err)));
              setStatus('error');
            });
        } else if (channelStatus === 'error') {
          setStatus('error');
          setError(new Error(`Realtime-Kanal für KPI "${kpiId}" meldet Verbindungsfehler`));
        } else if (channelStatus === 'offline') {
          setStatus('offline');
        }
      }
    );

    // 3. Cleanup: Laufenden Effect ungültig machen, BEVOR unsubscribe() ausgeführt wird
    return () => {
      isCancelled = true;
      subscription.unsubscribe();
    };
  }, [kpiId]);

  return {
    snapshot,
    status,
    error,
    refresh,
  };
}
