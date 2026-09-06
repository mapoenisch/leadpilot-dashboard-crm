import { useState, useEffect, useCallback, useRef } from 'react';
import {
  fetchLatestLiveKpi,
  subscribeToLiveKpi,
  LiveKpiSnapshot,
  LiveKpiReadStatus,
} from '@/services/liveKpi/liveKpiReadAdapter';
import { isSupabaseConfigured } from '@/services/db/supabaseClient';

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
 */
export function useLiveKpi(kpiId: string): UseLiveKpiResult {
  const [snapshot, setSnapshot] = useState<LiveKpiSnapshot | null>(null);
  const [status, setStatus] = useState<LiveKpiReadStatus>(() =>
    isSupabaseConfigured ? 'loading' : 'unconfigured'
  );
  const [error, setError] = useState<Error | null>(null);

  // Verhindert doppelte Aufrufe oder veraltete State-Updates bei schnellem KPI-Wechsel
  const isMountedRef = useRef(true);

  const loadSnapshot = useCallback(async () => {
    if (!isSupabaseConfigured) {
      if (isMountedRef.current) {
        setStatus('unconfigured');
        setSnapshot(null);
      }
      return;
    }

    try {
      const data = await fetchLatestLiveKpi(kpiId);
      if (isMountedRef.current) {
        setSnapshot(data);
        setError(null);
      }
    } catch (err) {
      if (isMountedRef.current) {
        setError(err instanceof Error ? err : new Error(String(err)));
        setStatus('error');
      }
    }
  }, [kpiId]);

  const refresh = useCallback(async () => {
    await loadSnapshot();
  }, [loadSnapshot]);

  useEffect(() => {
    isMountedRef.current = true;

    if (!isSupabaseConfigured) {
      setStatus('unconfigured');
      setSnapshot(null);
      setError(null);
      return () => {
        isMountedRef.current = false;
      };
    }

    setStatus('loading');
    setError(null);

    // 1. Initialen Snapshot laden
    loadSnapshot().then(() => {
      // Wenn nach dem initialen Laden noch kein Realtime-Status da ist, temporär offline oder loading belassen
    });

    // 2. Realtime-Subscription mit expliziter Statusbehandlung
    const subscription = subscribeToLiveKpi(
      kpiId,
      (newSnapshot) => {
        if (!isMountedRef.current) return;
        setSnapshot(newSnapshot);
        setStatus('live');
        setError(null);
      },
      (channelStatus) => {
        if (!isMountedRef.current) return;

        if (channelStatus === 'subscribed') {
          // Bei erfolgreichem Realtime-Connect: aktuellen Snapshot erneut laden und Status 'live' setzen
          loadSnapshot().then(() => {
            if (isMountedRef.current) {
              setStatus('live');
            }
          });
        } else if (channelStatus === 'error') {
          // CHANNEL_ERROR oder TIMED_OUT führt zu Status 'error'
          setStatus('error');
          setError(new Error(`Realtime-Kanal für KPI "${kpiId}" meldet Verbindungsfehler`));
        } else if (channelStatus === 'offline') {
          // CLOSED führt zu Status 'offline'
          setStatus('offline');
        }
      }
    );

    // 3. Exakt einmal unsubscribe beim Unmount oder KPI-Wechsel
    return () => {
      isMountedRef.current = false;
      subscription.unsubscribe();
    };
  }, [kpiId, loadSnapshot]);

  return {
    snapshot,
    status,
    error,
    refresh,
  };
}
